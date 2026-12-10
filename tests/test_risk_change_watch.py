"""Bevakningsregler testas utan nätverk eller kunduppgifter."""
import importlib.util
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location("risk_watch", Path(__file__).parents[1] / "examples" / "risk_change_watch.py")
watch = importlib.util.module_from_spec(spec)
spec.loader.exec_module(watch)


def page(next_since="2026-11-21T00:00:00Z", more=False):
    return {"kind": "risk_changes", "jurisdiction": "US", "items": [{"id": "case-1"}], "next_since": next_since, "more": more}


class RiskWatchTests(unittest.TestCase):
    def test_checkpoint_only_after_acknowledgement(self):
        events = []
        watch.sync_once({"since": "2026-11-20T00:00:00Z"}, lambda b: events.append("page"), lambda s: events.append(s["since"]), fetch=lambda u, e: (200, {}, page()))
        self.assertEqual(events, ["page", "2026-11-21T00:00:00Z"])

    def test_failed_customer_write_never_advances_checkpoint(self):
        checkpoints = []
        def reject(body):
            raise RuntimeError("kundlagringen är otillgänglig")
        with self.assertRaises(RuntimeError):
            watch.sync_once({"since": "2026-11-20T00:00:00Z"}, reject, checkpoints.append, fetch=lambda u, e: (200, {}, page()))
        self.assertEqual(checkpoints, [])

    def test_pagination_consumes_every_page_with_distinct_cursor(self):
        urls, stored = [], []
        def fetch(url, etag):
            urls.append((url, etag))
            return (200, {"ETag": '"page-one"'}, page("2026-11-21T00:00:00Z", True)) if len(urls) == 1 else (200, {}, page("2026-11-22T00:00:00Z"))
        result = watch.sync_once({"since": "2026-11-20T00:00:00Z"}, stored.append, lambda s: None, fetch=fetch)
        self.assertEqual(len(stored), 2)
        self.assertIn("since=2026-11-21T00%3A00%3A00Z", urls[1][0])
        self.assertIsNone(urls[1][1])
        self.assertEqual(result["state"]["since"], "2026-11-22T00:00:00Z")

    def test_304_does_not_write_or_advance(self):
        writes = []
        state = {"since": "2026-11-20T00:00:00Z"}
        result = watch.sync_once(state, writes.append, writes.append, fetch=lambda u, e: (304, {}, None))
        self.assertEqual(writes, [])
        self.assertEqual(result["state"], state)
        self.assertTrue(result["unchanged"])

    def test_stale_or_non_ready_responses_never_advance(self):
        for status, headers, body in [(200, {}, {**page(), "stale": True}), (200, {"Warning": '110 - "Response is Stale"'}, page()), (503, {}, {}), (202, {}, {}), (200, {}, {"status": "preparing"})]:
            writes = []
            with self.assertRaises(RuntimeError):
                watch.sync_once({"since": "2026-11-20T00:00:00Z"}, writes.append, writes.append, fetch=lambda u, e: (status, headers, body))
            self.assertEqual(writes, [])

    def test_non_advancing_cursor_stops_without_acknowledgement(self):
        writes = []
        with self.assertRaises(ValueError):
            watch.sync_once({"since": "2026-11-20T00:00:00Z"}, writes.append, writes.append, fetch=lambda u, e: (200, {}, page("2026-11-20T00:00:00Z", True)))
        self.assertEqual(writes, [])

    def test_jurisdiction_cannot_be_misrepresented_as_eu(self):
        writes = []
        with self.assertRaises(ValueError):
            watch.sync_once({"since": "2026-11-20T00:00:00Z"}, writes.append, writes.append, fetch=lambda u, e: (200, {}, {**page(), "jurisdiction": "EU"}))
        self.assertEqual(writes, [])


if __name__ == "__main__":
    unittest.main()