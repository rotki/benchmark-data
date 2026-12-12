window.BENCHMARK_DATA = {
  "lastUpdate": 1797091219359,
  "repoUrl": "https://github.com/rotki/rotki",
  "entries": {
    "rotki backend macro benchmarks (develop)": [
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "b1bccccd89d8a7ed3765e109dc6d5b3ed9107f05",
          "message": "Merge branch 'bugfixes' into develop",
          "timestamp": "2026-06-11T17:44:02Z",
          "url": "https://github.com/rotki/rotki/commit/b1bccccd89d8a7ed3765e109dc6d5b3ed9107f05"
        },
        "date": 1781245089199,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1756.3,
            "unit": "ms",
            "extra": "min 1744.73ms, stddev 656.59ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1569.19,
            "unit": "ms",
            "extra": "min 1545.07ms, stddev 271.99ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.95,
            "unit": "ms",
            "extra": "min 45.9ms, stddev 0.04ms"
          },
          {
            "name": "small/asset_search",
            "value": 87.05,
            "unit": "ms",
            "extra": "min 86.99ms, stddev 0.41ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.93,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 136.01,
            "unit": "ms",
            "extra": "min 135.95ms, stddev 0.53ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1744.54,
            "unit": "ms",
            "extra": "min 1744.23ms, stddev 18.21ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1613.87,
            "unit": "ms",
            "extra": "min 1612.29ms, stddev 7.25ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1127.96,
            "unit": "ms",
            "extra": "min 1125.95ms, stddev 11.98ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1126.9,
            "unit": "ms",
            "extra": "min 1123.02ms, stddev 12.5ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1248.13,
            "unit": "ms",
            "extra": "min 1236.96ms, stddev 17.39ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1109.93,
            "unit": "ms",
            "extra": "min 1101.01ms, stddev 14.67ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.95,
            "unit": "ms",
            "extra": "min 86.96ms, stddev 1.26ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.01,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.49ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2108.96,
            "unit": "ms",
            "extra": "min 2104.95ms, stddev 5.27ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "1df73d84a939acfc2963957be877b6819f131ab2",
          "message": "Merge branch 'bugfixes' into develop\n\n# Conflicts:\n#\tdocs/changelog.rst\n#\tfrontend/pnpm-lock.yaml\n#\tfrontend/pnpm-workspace.yaml",
          "timestamp": "2026-06-12T16:31:39Z",
          "url": "https://github.com/rotki/rotki/commit/1df73d84a939acfc2963957be877b6819f131ab2"
        },
        "date": 1781330483036,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1487.67,
            "unit": "ms",
            "extra": "min 1485.79ms, stddev 525.31ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1405.91,
            "unit": "ms",
            "extra": "min 1395.84ms, stddev 225.96ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.89,
            "unit": "ms",
            "extra": "min 45.81ms, stddev 0.1ms"
          },
          {
            "name": "small/asset_search",
            "value": 83.97,
            "unit": "ms",
            "extra": "min 83.91ms, stddev 0.08ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.87,
            "unit": "ms",
            "extra": "min 42.7ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.85ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.11,
            "unit": "ms",
            "extra": "min 124.13ms, stddev 1.28ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1486.75,
            "unit": "ms",
            "extra": "min 1468.11ms, stddev 8.37ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1455.15,
            "unit": "ms",
            "extra": "min 1452.14ms, stddev 8.12ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1122.02,
            "unit": "ms",
            "extra": "min 1119.02ms, stddev 1.87ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1122.73,
            "unit": "ms",
            "extra": "min 1121.69ms, stddev 3.42ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1238.99,
            "unit": "ms",
            "extra": "min 1234.09ms, stddev 3.39ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1111.96,
            "unit": "ms",
            "extra": "min 1108.77ms, stddev 3.16ms"
          },
          {
            "name": "whale/asset_search",
            "value": 83.98,
            "unit": "ms",
            "extra": "min 82.98ms, stddev 0.51ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.91,
            "unit": "ms",
            "extra": "min 42.63ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2139.05,
            "unit": "ms",
            "extra": "min 2137.82ms, stddev 2.91ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "1df73d84a939acfc2963957be877b6819f131ab2",
          "message": "Merge branch 'bugfixes' into develop\n\n# Conflicts:\n#\tdocs/changelog.rst\n#\tfrontend/pnpm-lock.yaml\n#\tfrontend/pnpm-workspace.yaml",
          "timestamp": "2026-06-12T16:31:39Z",
          "url": "https://github.com/rotki/rotki/commit/1df73d84a939acfc2963957be877b6819f131ab2"
        },
        "date": 1781418034904,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1804.89,
            "unit": "ms",
            "extra": "min 1750.29ms, stddev 682.38ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1610.15,
            "unit": "ms",
            "extra": "min 1583.07ms, stddev 297.84ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.97,
            "unit": "ms",
            "extra": "min 46.27ms, stddev 0.32ms"
          },
          {
            "name": "small/asset_search",
            "value": 88.79,
            "unit": "ms",
            "extra": "min 86.99ms, stddev 1.11ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.9ms, stddev 0.42ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.96ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 130.04,
            "unit": "ms",
            "extra": "min 128.95ms, stddev 1.04ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1769.94,
            "unit": "ms",
            "extra": "min 1747.41ms, stddev 29.54ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1672.94,
            "unit": "ms",
            "extra": "min 1654.84ms, stddev 44.7ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1209.99,
            "unit": "ms",
            "extra": "min 1203.99ms, stddev 3.94ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1209.03,
            "unit": "ms",
            "extra": "min 1203.97ms, stddev 3.17ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1329.98,
            "unit": "ms",
            "extra": "min 1324.99ms, stddev 6.11ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1198.95,
            "unit": "ms",
            "extra": "min 1192.98ms, stddev 4.89ms"
          },
          {
            "name": "whale/asset_search",
            "value": 88.01,
            "unit": "ms",
            "extra": "min 87.96ms, stddev 0.44ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.03ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2271.95,
            "unit": "ms",
            "extra": "min 2265.02ms, stddev 4.86ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "3771549590fd7c804ff2cc34a8fc1ac1f61d58f1",
          "message": "ci: install mcp extra for backend tests",
          "timestamp": "2026-06-13T20:13:41Z",
          "url": "https://github.com/rotki/rotki/commit/3771549590fd7c804ff2cc34a8fc1ac1f61d58f1"
        },
        "date": 1781506862009,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1696.07,
            "unit": "ms",
            "extra": "min 1691.55ms, stddev 680.1ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1549.45,
            "unit": "ms",
            "extra": "min 1538.58ms, stddev 284.68ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.97,
            "unit": "ms",
            "extra": "min 45.94ms, stddev 0.02ms"
          },
          {
            "name": "small/asset_search",
            "value": 87,
            "unit": "ms",
            "extra": "min 86.86ms, stddev 0.57ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.02ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.99,
            "unit": "ms",
            "extra": "min 126.95ms, stddev 0.54ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1692.31,
            "unit": "ms",
            "extra": "min 1691.15ms, stddev 28.78ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1619.77,
            "unit": "ms",
            "extra": "min 1612.19ms, stddev 9.34ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1186.99,
            "unit": "ms",
            "extra": "min 1180.94ms, stddev 5.44ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1187.69,
            "unit": "ms",
            "extra": "min 1180.99ms, stddev 4.24ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1312.99,
            "unit": "ms",
            "extra": "min 1305.02ms, stddev 3.93ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1174.98,
            "unit": "ms",
            "extra": "min 1170.97ms, stddev 3.84ms"
          },
          {
            "name": "whale/asset_search",
            "value": 86.99,
            "unit": "ms",
            "extra": "min 86.0ms, stddev 0.45ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.45ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2238.99,
            "unit": "ms",
            "extra": "min 2233.01ms, stddev 4.24ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "26e227c48df20b2d93a5f24682e0df1be47bf044",
          "message": "Merge pull request #12419 from yabirgb/asyncio-gevent\n\nCustom selector for async test",
          "timestamp": "2026-06-15T08:35:25Z",
          "url": "https://github.com/rotki/rotki/commit/26e227c48df20b2d93a5f24682e0df1be47bf044"
        },
        "date": 1781593555345,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1857.65,
            "unit": "ms",
            "extra": "min 1852.35ms, stddev 783.94ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1706.01,
            "unit": "ms",
            "extra": "min 1620.41ms, stddev 292.52ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.98,
            "unit": "ms",
            "extra": "min 46.92ms, stddev 0.03ms"
          },
          {
            "name": "small/asset_search",
            "value": 89.85,
            "unit": "ms",
            "extra": "min 89.02ms, stddev 0.61ms"
          },
          {
            "name": "small/manual_balances",
            "value": 43.9,
            "unit": "ms",
            "extra": "min 43.04ms, stddev 0.4ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.97ms, stddev 0.0ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 134,
            "unit": "ms",
            "extra": "min 132.97ms, stddev 1.12ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1859.27,
            "unit": "ms",
            "extra": "min 1851.48ms, stddev 23.03ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1702.91,
            "unit": "ms",
            "extra": "min 1680.36ms, stddev 15.96ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1206.99,
            "unit": "ms",
            "extra": "min 1202.99ms, stddev 2.45ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1206.97,
            "unit": "ms",
            "extra": "min 1203.01ms, stddev 3.2ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1326.98,
            "unit": "ms",
            "extra": "min 1324.09ms, stddev 2.48ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1193.94,
            "unit": "ms",
            "extra": "min 1191.04ms, stddev 2.94ms"
          },
          {
            "name": "whale/asset_search",
            "value": 91.97,
            "unit": "ms",
            "extra": "min 88.96ms, stddev 1.66ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 43.94,
            "unit": "ms",
            "extra": "min 43.04ms, stddev 0.42ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2280.96,
            "unit": "ms",
            "extra": "min 2276.01ms, stddev 4.3ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "78d8a4ccf8f4795fd5ae0a6e7ea5ef3bc9bd94ca",
          "message": "Merge pull request #12436 from LefterisJP/mcp_gating\n\nGate MCP access behind Basic premium tier and up",
          "timestamp": "2026-06-16T11:23:18Z",
          "url": "https://github.com/rotki/rotki/commit/78d8a4ccf8f4795fd5ae0a6e7ea5ef3bc9bd94ca"
        },
        "date": 1781678533422,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1748.33,
            "unit": "ms",
            "extra": "min 1747.77ms, stddev 734.61ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1619.27,
            "unit": "ms",
            "extra": "min 1582.24ms, stddev 286.55ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46,
            "unit": "ms",
            "extra": "min 45.92ms, stddev 0.56ms"
          },
          {
            "name": "small/asset_search",
            "value": 87.98,
            "unit": "ms",
            "extra": "min 87.87ms, stddev 0.38ms"
          },
          {
            "name": "small/manual_balances",
            "value": 43.02,
            "unit": "ms",
            "extra": "min 42.98ms, stddev 0.02ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.95ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 128.98,
            "unit": "ms",
            "extra": "min 128.93ms, stddev 1.11ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1693.5,
            "unit": "ms",
            "extra": "min 1686.36ms, stddev 25.49ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1631.43,
            "unit": "ms",
            "extra": "min 1621.75ms, stddev 17.37ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1199.01,
            "unit": "ms",
            "extra": "min 1191.99ms, stddev 3.98ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1197.71,
            "unit": "ms",
            "extra": "min 1192.02ms, stddev 3.88ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1316.99,
            "unit": "ms",
            "extra": "min 1310.97ms, stddev 5.17ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1185.97,
            "unit": "ms",
            "extra": "min 1177.99ms, stddev 4.2ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.94,
            "unit": "ms",
            "extra": "min 87.0ms, stddev 0.52ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.04ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.99,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.54ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2245.93,
            "unit": "ms",
            "extra": "min 2236.05ms, stddev 10.24ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "78d8a4ccf8f4795fd5ae0a6e7ea5ef3bc9bd94ca",
          "message": "Merge pull request #12436 from LefterisJP/mcp_gating\n\nGate MCP access behind Basic premium tier and up",
          "timestamp": "2026-06-16T11:23:18Z",
          "url": "https://github.com/rotki/rotki/commit/78d8a4ccf8f4795fd5ae0a6e7ea5ef3bc9bd94ca"
        },
        "date": 1781763945767,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1794.43,
            "unit": "ms",
            "extra": "min 1742.56ms, stddev 715.04ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1549.8,
            "unit": "ms",
            "extra": "min 1543.35ms, stddev 273.56ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.95,
            "unit": "ms",
            "extra": "min 45.92ms, stddev 0.02ms"
          },
          {
            "name": "small/asset_search",
            "value": 86.94,
            "unit": "ms",
            "extra": "min 85.99ms, stddev 0.54ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.0ms, stddev 0.43ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 134.97,
            "unit": "ms",
            "extra": "min 133.98ms, stddev 0.71ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1787.21,
            "unit": "ms",
            "extra": "min 1741.64ms, stddev 27.11ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1609.71,
            "unit": "ms",
            "extra": "min 1607.08ms, stddev 2.97ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1115.97,
            "unit": "ms",
            "extra": "min 1112.0ms, stddev 2.9ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1117,
            "unit": "ms",
            "extra": "min 1109.98ms, stddev 4.29ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1237.98,
            "unit": "ms",
            "extra": "min 1233.16ms, stddev 3.29ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1102.97,
            "unit": "ms",
            "extra": "min 1101.96ms, stddev 1.96ms"
          },
          {
            "name": "whale/asset_search",
            "value": 86.02,
            "unit": "ms",
            "extra": "min 85.99ms, stddev 0.53ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.01,
            "unit": "ms",
            "extra": "min 42.0ms, stddev 0.51ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.03ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2096.97,
            "unit": "ms",
            "extra": "min 2090.05ms, stddev 5.15ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "2a2458a02d0cf015adb82a4fa3c09ae67b832f23",
          "message": "Merge branch 'bugfixes' into develop",
          "timestamp": "2026-06-18T22:05:00Z",
          "url": "https://github.com/rotki/rotki/commit/2a2458a02d0cf015adb82a4fa3c09ae67b832f23"
        },
        "date": 1781851617132,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1856.47,
            "unit": "ms",
            "extra": "min 1854.24ms, stddev 823.04ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1685.96,
            "unit": "ms",
            "extra": "min 1653.48ms, stddev 311.15ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 47.95,
            "unit": "ms",
            "extra": "min 47.9ms, stddev 0.04ms"
          },
          {
            "name": "small/asset_search",
            "value": 89.79,
            "unit": "ms",
            "extra": "min 88.99ms, stddev 0.76ms"
          },
          {
            "name": "small/manual_balances",
            "value": 43.89,
            "unit": "ms",
            "extra": "min 42.96ms, stddev 0.52ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.97ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 146.94,
            "unit": "ms",
            "extra": "min 144.96ms, stddev 1.09ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 108.99,
            "unit": "ms",
            "extra": "min 108.0ms, stddev 0.72ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1854.81,
            "unit": "ms",
            "extra": "min 1853.86ms, stddev 23.35ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1743.57,
            "unit": "ms",
            "extra": "min 1717.68ms, stddev 23.08ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1222.02,
            "unit": "ms",
            "extra": "min 1220.96ms, stddev 1.93ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1224.07,
            "unit": "ms",
            "extra": "min 1222.68ms, stddev 4.45ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1344,
            "unit": "ms",
            "extra": "min 1343.18ms, stddev 4.08ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1219,
            "unit": "ms",
            "extra": "min 1208.92ms, stddev 6.44ms"
          },
          {
            "name": "whale/asset_search",
            "value": 90.05,
            "unit": "ms",
            "extra": "min 86.99ms, stddev 2.26ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 43.92,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 0.53ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.45ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2550.88,
            "unit": "ms",
            "extra": "min 2503.28ms, stddev 31.73ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2976,
            "unit": "ms",
            "extra": "min 2954.0ms, stddev 28.17ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "8171f42fa73b379293ba3c9ad242fad364317ede",
          "message": "chore(deps): bump http-proxy-middleware to 4.1.0\n\nMajor bump from 3.0.6 (only dev-proxy consumes it directly). dev-proxy\nalready uses the v3-style on:{} event API and is ESM with Node 22+, so\nnone of the v4 breaking changes (ESM-only, dropped Node<=20, removed\nlegacyCreateProxyMiddleware) apply.\n\nv4 also dropped its transitive http-proxy dependency (replaced internally\nby httpxy), which the electron dev proxy was relying on via a phantom\n'import httpProxy from http-proxy'. Switch app-server to httpxy as an\nexplicit dev dependency: it is loaded via dynamic import on the dev-only\nproxy path and marked external in the main vite config, so it stays out\nof the production main bundle entirely - an improvement over http-proxy,\nwhich was previously inlined into it.",
          "timestamp": "2026-06-19T09:47:22Z",
          "url": "https://github.com/rotki/rotki/commit/8171f42fa73b379293ba3c9ad242fad364317ede"
        },
        "date": 1781935245070,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1749.49,
            "unit": "ms",
            "extra": "min 1697.58ms, stddev 704.85ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1592.56,
            "unit": "ms",
            "extra": "min 1587.13ms, stddev 281.13ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.97,
            "unit": "ms",
            "extra": "min 46.91ms, stddev 0.04ms"
          },
          {
            "name": "small/asset_search",
            "value": 89.01,
            "unit": "ms",
            "extra": "min 87.76ms, stddev 0.89ms"
          },
          {
            "name": "small/manual_balances",
            "value": 43.08,
            "unit": "ms",
            "extra": "min 42.87ms, stddev 0.44ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.93ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 143,
            "unit": "ms",
            "extra": "min 139.05ms, stddev 1.95ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 106.97,
            "unit": "ms",
            "extra": "min 105.94ms, stddev 0.77ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1748.81,
            "unit": "ms",
            "extra": "min 1693.52ms, stddev 46.76ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1673.21,
            "unit": "ms",
            "extra": "min 1630.44ms, stddev 23.53ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1203.99,
            "unit": "ms",
            "extra": "min 1200.99ms, stddev 4.08ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1202.04,
            "unit": "ms",
            "extra": "min 1200.66ms, stddev 1.41ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1322.13,
            "unit": "ms",
            "extra": "min 1313.97ms, stddev 3.54ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1194.99,
            "unit": "ms",
            "extra": "min 1189.01ms, stddev 3.29ms"
          },
          {
            "name": "whale/asset_search",
            "value": 88.02,
            "unit": "ms",
            "extra": "min 87.8ms, stddev 0.87ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.88ms, stddev 0.43ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.42ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2499.85,
            "unit": "ms",
            "extra": "min 2487.13ms, stddev 13.58ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2853,
            "unit": "ms",
            "extra": "min 2838.0ms, stddev 11.08ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "8171f42fa73b379293ba3c9ad242fad364317ede",
          "message": "chore(deps): bump http-proxy-middleware to 4.1.0\n\nMajor bump from 3.0.6 (only dev-proxy consumes it directly). dev-proxy\nalready uses the v3-style on:{} event API and is ESM with Node 22+, so\nnone of the v4 breaking changes (ESM-only, dropped Node<=20, removed\nlegacyCreateProxyMiddleware) apply.\n\nv4 also dropped its transitive http-proxy dependency (replaced internally\nby httpxy), which the electron dev proxy was relying on via a phantom\n'import httpProxy from http-proxy'. Switch app-server to httpxy as an\nexplicit dev dependency: it is loaded via dynamic import on the dev-only\nproxy path and marked external in the main vite config, so it stays out\nof the production main bundle entirely - an improvement over http-proxy,\nwhich was previously inlined into it.",
          "timestamp": "2026-06-19T09:47:22Z",
          "url": "https://github.com/rotki/rotki/commit/8171f42fa73b379293ba3c9ad242fad364317ede"
        },
        "date": 1782023578164,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1760.17,
            "unit": "ms",
            "extra": "min 1746.69ms, stddev 638.51ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1589.57,
            "unit": "ms",
            "extra": "min 1555.71ms, stddev 342.17ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.85,
            "unit": "ms",
            "extra": "min 45.91ms, stddev 0.51ms"
          },
          {
            "name": "small/asset_search",
            "value": 88.01,
            "unit": "ms",
            "extra": "min 86.99ms, stddev 1.4ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 42.87ms, stddev 0.02ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.94ms, stddev 0.03ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 149.02,
            "unit": "ms",
            "extra": "min 147.0ms, stddev 1.29ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 112.01,
            "unit": "ms",
            "extra": "min 111.95ms, stddev 0.53ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1746.49,
            "unit": "ms",
            "extra": "min 1737.58ms, stddev 4.68ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1628.17,
            "unit": "ms",
            "extra": "min 1618.59ms, stddev 7.56ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1132.04,
            "unit": "ms",
            "extra": "min 1128.99ms, stddev 4.15ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1130.99,
            "unit": "ms",
            "extra": "min 1129.68ms, stddev 3.27ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1246.98,
            "unit": "ms",
            "extra": "min 1243.18ms, stddev 4.1ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1117.14,
            "unit": "ms",
            "extra": "min 1115.01ms, stddev 3.26ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.96,
            "unit": "ms",
            "extra": "min 87.01ms, stddev 0.7ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.01ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.03ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2334.99,
            "unit": "ms",
            "extra": "min 2334.08ms, stddev 9.7ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2700.01,
            "unit": "ms",
            "extra": "min 2690.02ms, stddev 4.95ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "506ed033891cffcdd58f939a8ff18cf6a7414fc1",
          "message": "fix: fold globaldb v18 upgrade into unreleased v16_v17\n\nThe Moralis price source change bumped GLOBAL_DB_VERSION 17->18 and added a\nnew v17_v18 upgrade, but the v1.44 v16_v17 upgrade was still unreleased and\nthe packaged global.db is at v17. The version mismatch broke the globaldb\nreset and packaged-db consistency tests on develop.\n\nFold the moralis price-source step (J/10) into the existing v16_v17 upgrade,\nrevert GLOBAL_DB_VERSION back to 17, drop v17_v18.py and its registration,\nand merge the upgrade test assertion into test_upgrade_v16_v17.\n\nAlso document in CLAUDE.md/AGENTS.md to check whether the latest globaldb\nupgrade is released before adding a new one vs extending the unreleased one.",
          "timestamp": "2026-06-21T21:59:34Z",
          "url": "https://github.com/rotki/rotki/commit/506ed033891cffcdd58f939a8ff18cf6a7414fc1"
        },
        "date": 1782111889311,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1597.78,
            "unit": "ms",
            "extra": "min 1544.6ms, stddev 603.1ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1475.56,
            "unit": "ms",
            "extra": "min 1450.31ms, stddev 243.11ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.99,
            "unit": "ms",
            "extra": "min 46.96ms, stddev 0.02ms"
          },
          {
            "name": "small/asset_search",
            "value": 85.97,
            "unit": "ms",
            "extra": "min 85.02ms, stddev 0.69ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 42.91ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.75ms, stddev 0.12ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 144.9,
            "unit": "ms",
            "extra": "min 144.01ms, stddev 0.84ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 105,
            "unit": "ms",
            "extra": "min 104.74ms, stddev 0.59ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1593.77,
            "unit": "ms",
            "extra": "min 1590.55ms, stddev 2.05ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1523.75,
            "unit": "ms",
            "extra": "min 1516.76ms, stddev 9.95ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1134.06,
            "unit": "ms",
            "extra": "min 1131.95ms, stddev 2.45ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1134.01,
            "unit": "ms",
            "extra": "min 1132.03ms, stddev 2.31ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1251,
            "unit": "ms",
            "extra": "min 1247.95ms, stddev 4.1ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1125.97,
            "unit": "ms",
            "extra": "min 1121.0ms, stddev 2.97ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85.75,
            "unit": "ms",
            "extra": "min 84.99ms, stddev 0.48ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 42.85ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.76ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2389.3,
            "unit": "ms",
            "extra": "min 2367.15ms, stddev 11.57ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2719,
            "unit": "ms",
            "extra": "min 2700.99ms, stddev 11.15ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "46d909f0d61b345f0dedcb275230a2a8a72f28c4",
          "message": "Bit2me: apply review feedback and fix API bugs\n\nPR review feedback and bugfixes for Bit2me exchange integration",
          "timestamp": "2026-06-21T21:40:01Z",
          "url": "https://github.com/rotki/rotki/commit/46d909f0d61b345f0dedcb275230a2a8a72f28c4"
        },
        "date": 1782193731857,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1765.19,
            "unit": "ms",
            "extra": "min 1705.82ms, stddev 602.97ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1542,
            "unit": "ms",
            "extra": "min 1534.28ms, stddev 255.42ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 47.96,
            "unit": "ms",
            "extra": "min 47.92ms, stddev 0.33ms"
          },
          {
            "name": "small/asset_search",
            "value": 88.18,
            "unit": "ms",
            "extra": "min 87.83ms, stddev 0.45ms"
          },
          {
            "name": "small/manual_balances",
            "value": 43.94,
            "unit": "ms",
            "extra": "min 43.71ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.93ms, stddev 0.4ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 150.89,
            "unit": "ms",
            "extra": "min 146.92ms, stddev 2.21ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 108.93,
            "unit": "ms",
            "extra": "min 107.99ms, stddev 38.64ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1704.25,
            "unit": "ms",
            "extra": "min 1703.03ms, stddev 11.15ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1596.82,
            "unit": "ms",
            "extra": "min 1579.14ms, stddev 10.81ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1168.07,
            "unit": "ms",
            "extra": "min 1165.09ms, stddev 2.48ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1164.96,
            "unit": "ms",
            "extra": "min 1163.93ms, stddev 1.96ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1284.9,
            "unit": "ms",
            "extra": "min 1280.32ms, stddev 3.72ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1158.01,
            "unit": "ms",
            "extra": "min 1156.14ms, stddev 3.79ms"
          },
          {
            "name": "whale/asset_search",
            "value": 88.01,
            "unit": "ms",
            "extra": "min 86.98ms, stddev 0.72ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 43.94,
            "unit": "ms",
            "extra": "min 43.91ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.97ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2473.11,
            "unit": "ms",
            "extra": "min 2457.08ms, stddev 11.71ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2873,
            "unit": "ms",
            "extra": "min 2850.98ms, stddev 12.46ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "36f70c8ce5b09c2799638505b2d9e62098ab1137",
          "message": " Add MCP server exposing rotki data to LLM clients\n\nAdd a premium-gated Model Context Protocol server that lets local LLM\n  clients query the user's rotki data. It runs as a stdio subprocess\n  talking to the running backend over REST, so no ports are exposed.\n\n  The public surface is a generic, privacy-filtered analytics layer rather\n  than one tool per question:\n  - refresh_analytics_data loads source tables (history_events by default,\n    balances opt-in) into an in-memory Polars session\n  - list_tables / describe_table expose the schema\n  - query_sql runs read-only Polars SQL (aggregations, joins, windows) so\n    the math is computed exactly instead of by the model\n  - info reports connectivity and unlock state (ungated)\n\n  All rows pass through a fail-closed privacy filter before they can be\n  queried: identifiers are HMAC-hashed consistently within a session,\n  free-text notes are redacted, and unrecognized columns are hidden by\n  default. A --privacy-mode flag selects balanced (default), strict, or raw.\n\n  History events load complete by default (opt-in --max-events cap),\n  accept second or millisecond time ranges, and gain readable year/datetime\n  columns so models can filter by date without unix-timestamp math.",
          "timestamp": "2026-06-16T14:37:57Z",
          "url": "https://github.com/rotki/rotki/commit/36f70c8ce5b09c2799638505b2d9e62098ab1137"
        },
        "date": 1782279923009,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1380.94,
            "unit": "ms",
            "extra": "min 1329.08ms, stddev 642.63ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1312.68,
            "unit": "ms",
            "extra": "min 1231.86ms, stddev 209.23ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 44.95,
            "unit": "ms",
            "extra": "min 44.94ms, stddev 0.04ms"
          },
          {
            "name": "small/asset_search",
            "value": 76.98,
            "unit": "ms",
            "extra": "min 76.0ms, stddev 0.65ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.06,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 116.99,
            "unit": "ms",
            "extra": "min 115.99ms, stddev 1.13ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 98.97,
            "unit": "ms",
            "extra": "min 92.03ms, stddev 6.86ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1381.32,
            "unit": "ms",
            "extra": "min 1380.1ms, stddev 45.57ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1336.61,
            "unit": "ms",
            "extra": "min 1333.52ms, stddev 64.28ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 950.99,
            "unit": "ms",
            "extra": "min 946.97ms, stddev 2.41ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 946.98,
            "unit": "ms",
            "extra": "min 946.78ms, stddev 1.84ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1042.16,
            "unit": "ms",
            "extra": "min 1039.0ms, stddev 2.54ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 941.06,
            "unit": "ms",
            "extra": "min 938.01ms, stddev 1.52ms"
          },
          {
            "name": "whale/asset_search",
            "value": 76.99,
            "unit": "ms",
            "extra": "min 76.95ms, stddev 0.52ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.43ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.88ms, stddev 0.04ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1963.21,
            "unit": "ms",
            "extra": "min 1945.97ms, stddev 13.88ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2355.98,
            "unit": "ms",
            "extra": "min 2322.99ms, stddev 320.56ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yabir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "9e37c9f57af106fc6f37999a6f62e1069811a664",
          "message": "Define once the session user for http clients",
          "timestamp": "2026-06-24T15:55:44Z",
          "url": "https://github.com/rotki/rotki/commit/9e37c9f57af106fc6f37999a6f62e1069811a664"
        },
        "date": 1782366540798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1640.93,
            "unit": "ms",
            "extra": "min 1640.11ms, stddev 695.17ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1449.92,
            "unit": "ms",
            "extra": "min 1439.52ms, stddev 296.13ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.97,
            "unit": "ms",
            "extra": "min 45.95ms, stddev 0.44ms"
          },
          {
            "name": "small/asset_search",
            "value": 86.01,
            "unit": "ms",
            "extra": "min 85.99ms, stddev 0.51ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.91ms, stddev 0.02ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 137.98,
            "unit": "ms",
            "extra": "min 136.01ms, stddev 0.89ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 104.02,
            "unit": "ms",
            "extra": "min 103.0ms, stddev 1.09ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1647.37,
            "unit": "ms",
            "extra": "min 1641.7ms, stddev 28.61ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1535.02,
            "unit": "ms",
            "extra": "min 1504.62ms, stddev 19.21ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1201,
            "unit": "ms",
            "extra": "min 1188.02ms, stddev 7.37ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1200.98,
            "unit": "ms",
            "extra": "min 1189.01ms, stddev 10.41ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1318,
            "unit": "ms",
            "extra": "min 1307.11ms, stddev 9.49ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1185.07,
            "unit": "ms",
            "extra": "min 1176.0ms, stddev 7.46ms"
          },
          {
            "name": "whale/asset_search",
            "value": 86.98,
            "unit": "ms",
            "extra": "min 85.98ms, stddev 1.43ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.54ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2484.04,
            "unit": "ms",
            "extra": "min 2444.01ms, stddev 19.67ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2824.01,
            "unit": "ms",
            "extra": "min 2768.01ms, stddev 33.62ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "be00ba4d91d6e3df44071ec619b01e74bc392b0e",
          "message": "fix: drop unnecessary type assertion in password-manager spec\n\nThe type-aware no-unnecessary-type-assertion rule flags the\n`{} as Record<string, string>` cast once the keyring bugfix spec\nlands in the merged develop tree. Annotate the backing store type\ninstead of asserting it.",
          "timestamp": "2026-06-25T14:43:13Z",
          "url": "https://github.com/rotki/rotki/commit/be00ba4d91d6e3df44071ec619b01e74bc392b0e"
        },
        "date": 1782453236239,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1491.24,
            "unit": "ms",
            "extra": "min 1439.98ms, stddev 611.78ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1343.99,
            "unit": "ms",
            "extra": "min 1329.77ms, stddev 242.34ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.89,
            "unit": "ms",
            "extra": "min 46.36ms, stddev 0.26ms"
          },
          {
            "name": "small/asset_search",
            "value": 85,
            "unit": "ms",
            "extra": "min 84.03ms, stddev 0.7ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.77ms, stddev 0.15ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 42.04ms, stddev 0.39ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 137.92,
            "unit": "ms",
            "extra": "min 137.0ms, stddev 0.77ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 102.81,
            "unit": "ms",
            "extra": "min 101.93ms, stddev 0.81ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1491.26,
            "unit": "ms",
            "extra": "min 1439.05ms, stddev 23.37ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1407.91,
            "unit": "ms",
            "extra": "min 1396.88ms, stddev 10.4ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1129.01,
            "unit": "ms",
            "extra": "min 1126.02ms, stddev 2.28ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1126.25,
            "unit": "ms",
            "extra": "min 1123.57ms, stddev 3.97ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1245.81,
            "unit": "ms",
            "extra": "min 1242.0ms, stddev 2.61ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1118.98,
            "unit": "ms",
            "extra": "min 1117.98ms, stddev 1.68ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85,
            "unit": "ms",
            "extra": "min 84.02ms, stddev 0.74ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.86ms, stddev 0.4ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.89,
            "unit": "ms",
            "extra": "min 42.79ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2366.04,
            "unit": "ms",
            "extra": "min 2359.24ms, stddev 5.76ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2659.02,
            "unit": "ms",
            "extra": "min 2646.11ms, stddev 14.35ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6e2a83e4add22529b8b586d04c7aa459a9ada678",
          "message": "Merge pull request #12484 from yabirgb/across",
          "timestamp": "2026-06-26T17:04:17Z",
          "url": "https://github.com/rotki/rotki/commit/6e2a83e4add22529b8b586d04c7aa459a9ada678"
        },
        "date": 1782538454043,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1691.82,
            "unit": "ms",
            "extra": "min 1691.31ms, stddev 638.32ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1458.32,
            "unit": "ms",
            "extra": "min 1440.45ms, stddev 266.73ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.98,
            "unit": "ms",
            "extra": "min 45.86ms, stddev 0.06ms"
          },
          {
            "name": "small/asset_search",
            "value": 86.76,
            "unit": "ms",
            "extra": "min 85.01ms, stddev 1.04ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.0ms, stddev 0.43ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 144.98,
            "unit": "ms",
            "extra": "min 144.0ms, stddev 1.22ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 109.99,
            "unit": "ms",
            "extra": "min 108.58ms, stddev 0.86ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1690.89,
            "unit": "ms",
            "extra": "min 1690.44ms, stddev 4.56ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1507.53,
            "unit": "ms",
            "extra": "min 1500.69ms, stddev 16.17ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1107.02,
            "unit": "ms",
            "extra": "min 1106.99ms, stddev 7.39ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1109.65,
            "unit": "ms",
            "extra": "min 1102.0ms, stddev 5.92ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1230.17,
            "unit": "ms",
            "extra": "min 1217.99ms, stddev 7.1ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1099,
            "unit": "ms",
            "extra": "min 1092.98ms, stddev 5.75ms"
          },
          {
            "name": "whale/asset_search",
            "value": 86,
            "unit": "ms",
            "extra": "min 84.99ms, stddev 1.51ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.05,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.44ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.86ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2289.99,
            "unit": "ms",
            "extra": "min 2282.01ms, stddev 3.95ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2624.05,
            "unit": "ms",
            "extra": "min 2622.02ms, stddev 7.81ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6e2a83e4add22529b8b586d04c7aa459a9ada678",
          "message": "Merge pull request #12484 from yabirgb/across",
          "timestamp": "2026-06-26T17:04:17Z",
          "url": "https://github.com/rotki/rotki/commit/6e2a83e4add22529b8b586d04c7aa459a9ada678"
        },
        "date": 1782626415085,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1802.76,
            "unit": "ms",
            "extra": "min 1751.07ms, stddev 691.3ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1515.64,
            "unit": "ms",
            "extra": "min 1473.31ms, stddev 288.11ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 47.01,
            "unit": "ms",
            "extra": "min 46.97ms, stddev 0.42ms"
          },
          {
            "name": "small/asset_search",
            "value": 89.97,
            "unit": "ms",
            "extra": "min 87.97ms, stddev 1.42ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.93,
            "unit": "ms",
            "extra": "min 42.88ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.01ms, stddev 0.44ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 152.07,
            "unit": "ms",
            "extra": "min 148.02ms, stddev 3.19ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 113.99,
            "unit": "ms",
            "extra": "min 112.97ms, stddev 1.01ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1748.19,
            "unit": "ms",
            "extra": "min 1694.68ms, stddev 48.39ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1543.61,
            "unit": "ms",
            "extra": "min 1524.13ms, stddev 28.27ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1125.99,
            "unit": "ms",
            "extra": "min 1118.01ms, stddev 5.42ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1128.57,
            "unit": "ms",
            "extra": "min 1120.98ms, stddev 4.62ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1249.06,
            "unit": "ms",
            "extra": "min 1239.08ms, stddev 6.08ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1115.02,
            "unit": "ms",
            "extra": "min 1109.05ms, stddev 4.7ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.96,
            "unit": "ms",
            "extra": "min 86.95ms, stddev 0.84ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.91ms, stddev 0.01ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.01,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.43ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2329.94,
            "unit": "ms",
            "extra": "min 2326.94ms, stddev 9.62ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2693.05,
            "unit": "ms",
            "extra": "min 2669.01ms, stddev 17.6ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6e2a83e4add22529b8b586d04c7aa459a9ada678",
          "message": "Merge pull request #12484 from yabirgb/across",
          "timestamp": "2026-06-26T17:04:17Z",
          "url": "https://github.com/rotki/rotki/commit/6e2a83e4add22529b8b586d04c7aa459a9ada678"
        },
        "date": 1782714103906,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1492.01,
            "unit": "ms",
            "extra": "min 1491.17ms, stddev 528.15ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1352.33,
            "unit": "ms",
            "extra": "min 1346.79ms, stddev 222.48ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.96,
            "unit": "ms",
            "extra": "min 46.91ms, stddev 0.04ms"
          },
          {
            "name": "small/asset_search",
            "value": 84.99,
            "unit": "ms",
            "extra": "min 83.96ms, stddev 0.68ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.91ms, stddev 0.43ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.79ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 141.06,
            "unit": "ms",
            "extra": "min 137.98ms, stddev 4.13ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 103.96,
            "unit": "ms",
            "extra": "min 103.01ms, stddev 0.44ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1491.36,
            "unit": "ms",
            "extra": "min 1439.8ms, stddev 28.18ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1407.85,
            "unit": "ms",
            "extra": "min 1405.03ms, stddev 6.3ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1125.97,
            "unit": "ms",
            "extra": "min 1124.02ms, stddev 2.47ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1123.08,
            "unit": "ms",
            "extra": "min 1121.67ms, stddev 3.87ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1239.94,
            "unit": "ms",
            "extra": "min 1238.1ms, stddev 2.24ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1116.88,
            "unit": "ms",
            "extra": "min 1113.03ms, stddev 2.15ms"
          },
          {
            "name": "whale/asset_search",
            "value": 84.71,
            "unit": "ms",
            "extra": "min 84.63ms, stddev 0.09ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.95ms, stddev 0.02ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.85,
            "unit": "ms",
            "extra": "min 42.08ms, stddev 0.37ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2358.01,
            "unit": "ms",
            "extra": "min 2350.05ms, stddev 3.86ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2663.15,
            "unit": "ms",
            "extra": "min 2657.01ms, stddev 3.7ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "8abb47426d4fac087a8f6ef573d5f60d8129e23e",
          "message": "ci(renovate): group non-major deps by subproject\n\nBucket minor/patch updates into frontend/core/colibri groups so\nthe dependency dashboard reads per-stack. Majors, GitHub Actions,\nDockerfile and submodules stay individual as before.",
          "timestamp": "2026-06-29T17:41:33Z",
          "url": "https://github.com/rotki/rotki/commit/8abb47426d4fac087a8f6ef573d5f60d8129e23e"
        },
        "date": 1782798699634,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1748.27,
            "unit": "ms",
            "extra": "min 1745.64ms, stddev 640.48ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1483.42,
            "unit": "ms",
            "extra": "min 1463.63ms, stddev 269.53ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.96,
            "unit": "ms",
            "extra": "min 46.03ms, stddev 0.51ms"
          },
          {
            "name": "small/asset_search",
            "value": 88.03,
            "unit": "ms",
            "extra": "min 86.99ms, stddev 1.55ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 42.83ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 150.03,
            "unit": "ms",
            "extra": "min 147.96ms, stddev 8.23ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 114.02,
            "unit": "ms",
            "extra": "min 113.97ms, stddev 0.55ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1749.31,
            "unit": "ms",
            "extra": "min 1694.28ms, stddev 35.26ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1556.23,
            "unit": "ms",
            "extra": "min 1529.69ms, stddev 17.31ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1129.01,
            "unit": "ms",
            "extra": "min 1128.0ms, stddev 5.8ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1128.81,
            "unit": "ms",
            "extra": "min 1127.7ms, stddev 2.07ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1247.95,
            "unit": "ms",
            "extra": "min 1242.97ms, stddev 5.11ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1116,
            "unit": "ms",
            "extra": "min 1113.09ms, stddev 4.19ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.94,
            "unit": "ms",
            "extra": "min 86.99ms, stddev 1.44ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.9ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.43ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2338.93,
            "unit": "ms",
            "extra": "min 2330.96ms, stddev 10.46ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2708.02,
            "unit": "ms",
            "extra": "min 2691.99ms, stddev 16.32ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "1931c02180035ae876e8579dd1126ae082eae9f8",
          "message": "fix: unify login unlock-flow stage layouts\n\nThe asset-update/loading stages shown during the login flow each used\ntheir own width and presentation, so the content shifted and resized as\nthe flow advanced (login form -> check -> prompt -> restart -> unlock).\n\n- Cap the update prompt at 27.5rem to match the login form and status\n  screens instead of 32rem.\n- Give the busy/restart/unlock spinner a matching 27.5rem centered,\n  text-centered container.\n- Render the checking/applying status as the same centered spinner +\n  title + message block as the other loading phases, dropping the flat\n  card and its oversized spinner-to-text gap.",
          "timestamp": "2026-06-30T19:52:28Z",
          "url": "https://github.com/rotki/rotki/commit/1931c02180035ae876e8579dd1126ae082eae9f8"
        },
        "date": 1782886247063,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1694.79,
            "unit": "ms",
            "extra": "min 1693.16ms, stddev 662.99ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1459.67,
            "unit": "ms",
            "extra": "min 1452.33ms, stddev 278.39ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.94,
            "unit": "ms",
            "extra": "min 45.92ms, stddev 0.89ms"
          },
          {
            "name": "small/asset_search",
            "value": 87.99,
            "unit": "ms",
            "extra": "min 86.96ms, stddev 0.46ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.03,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.48ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 148.99,
            "unit": "ms",
            "extra": "min 146.99ms, stddev 1.36ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 111.98,
            "unit": "ms",
            "extra": "min 109.99ms, stddev 0.9ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1693.67,
            "unit": "ms",
            "extra": "min 1692.76ms, stddev 39.42ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1539.47,
            "unit": "ms",
            "extra": "min 1530.54ms, stddev 12.47ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1119.01,
            "unit": "ms",
            "extra": "min 1116.98ms, stddev 1.59ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1118.76,
            "unit": "ms",
            "extra": "min 1116.01ms, stddev 1.74ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1235.01,
            "unit": "ms",
            "extra": "min 1233.99ms, stddev 1.84ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1106.08,
            "unit": "ms",
            "extra": "min 1104.09ms, stddev 3.8ms"
          },
          {
            "name": "whale/asset_search",
            "value": 86.99,
            "unit": "ms",
            "extra": "min 86.95ms, stddev 0.05ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 42.0ms, stddev 0.43ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2321.01,
            "unit": "ms",
            "extra": "min 2314.95ms, stddev 9.24ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2668,
            "unit": "ms",
            "extra": "min 2656.99ms, stddev 14.48ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f4b2e9c3335094d6ca94981563c7d58103ad35b0",
          "message": "Merge pull request #12506 from yabirgb/gpay\n\nSend messages for missing gnosisPay addresses",
          "timestamp": "2026-07-01T15:51:20Z",
          "url": "https://github.com/rotki/rotki/commit/f4b2e9c3335094d6ca94981563c7d58103ad35b0"
        },
        "date": 1782970704792,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1542.92,
            "unit": "ms",
            "extra": "min 1496.16ms, stddev 510.72ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1355.15,
            "unit": "ms",
            "extra": "min 1325.86ms, stddev 227.1ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.92,
            "unit": "ms",
            "extra": "min 45.96ms, stddev 0.43ms"
          },
          {
            "name": "small/asset_search",
            "value": 85.17,
            "unit": "ms",
            "extra": "min 81.99ms, stddev 1.62ms"
          },
          {
            "name": "small/manual_balances",
            "value": 43.04,
            "unit": "ms",
            "extra": "min 42.88ms, stddev 0.32ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.42ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 139.84,
            "unit": "ms",
            "extra": "min 132.93ms, stddev 4.78ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 101.99,
            "unit": "ms",
            "extra": "min 99.01ms, stddev 14.23ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1485.44,
            "unit": "ms",
            "extra": "min 1432.98ms, stddev 44.24ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1379.11,
            "unit": "ms",
            "extra": "min 1356.56ms, stddev 27.72ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1108.19,
            "unit": "ms",
            "extra": "min 1090.06ms, stddev 10.99ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1106.82,
            "unit": "ms",
            "extra": "min 1092.5ms, stddev 11.81ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1223.13,
            "unit": "ms",
            "extra": "min 1208.11ms, stddev 11.32ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1101.91,
            "unit": "ms",
            "extra": "min 1084.19ms, stddev 12.48ms"
          },
          {
            "name": "whale/asset_search",
            "value": 84.89,
            "unit": "ms",
            "extra": "min 82.87ms, stddev 1.21ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 43.09,
            "unit": "ms",
            "extra": "min 42.83ms, stddev 0.51ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.86,
            "unit": "ms",
            "extra": "min 42.02ms, stddev 0.48ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2307.94,
            "unit": "ms",
            "extra": "min 2280.02ms, stddev 21.55ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2662.14,
            "unit": "ms",
            "extra": "min 2642.03ms, stddev 41.72ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "e6e3aff9d788d4d5876bb1304708672ce697f866",
          "message": "dev: instance mode overrides stale VITE_BACKEND_URL from app/.env\n\nIn electron instance mode the renderer connected to the default backend\nport (4242) instead of the instance's reserved port. start-dev loads the\nenv files into process.env before prepareInstance writes the managed\nblock, so on a fresh instance run the default VITE_BACKEND_URL from\napp/.env lands in process.env. Vite gives process.env VITE_* vars priority\nover .env files, so that stale value shadowed the instance's real port.\n\nAdd readManagedBlockEnv and, in instance mode, propagate the whole managed\nblock (instance ports, data-dir pointers, dev flags) onto process.env\nafter it is written, overriding the stale seed. Previously only the dev\nflags were propagated.",
          "timestamp": "2026-07-02T15:49:12Z",
          "url": "https://github.com/rotki/rotki/commit/e6e3aff9d788d4d5876bb1304708672ce697f866"
        },
        "date": 1783056895117,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1906.84,
            "unit": "ms",
            "extra": "min 1748.56ms, stddev 729.68ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1241.72,
            "unit": "ms",
            "extra": "min 1225.55ms, stddev 278.03ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.03,
            "unit": "ms",
            "extra": "min 45.91ms, stddev 0.54ms"
          },
          {
            "name": "small/asset_search",
            "value": 85.05,
            "unit": "ms",
            "extra": "min 84.96ms, stddev 2.6ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.93,
            "unit": "ms",
            "extra": "min 42.87ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.44ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 149.97,
            "unit": "ms",
            "extra": "min 146.93ms, stddev 5.43ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 113.12,
            "unit": "ms",
            "extra": "min 110.0ms, stddev 3.03ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1854.69,
            "unit": "ms",
            "extra": "min 1744.05ms, stddev 62.44ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1363.61,
            "unit": "ms",
            "extra": "min 1314.37ms, stddev 25.57ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1144.08,
            "unit": "ms",
            "extra": "min 1132.95ms, stddev 10.74ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1145.76,
            "unit": "ms",
            "extra": "min 1143.0ms, stddev 2.56ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1258.19,
            "unit": "ms",
            "extra": "min 1249.95ms, stddev 7.24ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1128.88,
            "unit": "ms",
            "extra": "min 1122.0ms, stddev 9.21ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.97,
            "unit": "ms",
            "extra": "min 85.99ms, stddev 2.76ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.99,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.43ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.52ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2373.94,
            "unit": "ms",
            "extra": "min 2363.05ms, stddev 6.97ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2763.93,
            "unit": "ms",
            "extra": "min 2710.96ms, stddev 31.26ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ae9c98a22cfef202078d65ad0045598b7b4160d2",
          "message": "Merge pull request #12527 from yabirgb/deps\n\nBump dependencies and address unneded ignores",
          "timestamp": "2026-07-03T14:06:18Z",
          "url": "https://github.com/rotki/rotki/commit/ae9c98a22cfef202078d65ad0045598b7b4160d2"
        },
        "date": 1783142232547,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1748.55,
            "unit": "ms",
            "extra": "min 1747.73ms, stddev 643.11ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1229.59,
            "unit": "ms",
            "extra": "min 1220.05ms, stddev 276.22ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.07,
            "unit": "ms",
            "extra": "min 45.97ms, stddev 0.53ms"
          },
          {
            "name": "small/asset_search",
            "value": 86.9,
            "unit": "ms",
            "extra": "min 86.0ms, stddev 1.02ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.89,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.41ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.03ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 148.99,
            "unit": "ms",
            "extra": "min 147.0ms, stddev 1.4ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 111,
            "unit": "ms",
            "extra": "min 110.98ms, stddev 0.91ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1749.66,
            "unit": "ms",
            "extra": "min 1741.34ms, stddev 46.19ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1294.81,
            "unit": "ms",
            "extra": "min 1287.75ms, stddev 22.8ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1136.94,
            "unit": "ms",
            "extra": "min 1129.1ms, stddev 5.3ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1134.76,
            "unit": "ms",
            "extra": "min 1127.0ms, stddev 5.3ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1255.16,
            "unit": "ms",
            "extra": "min 1250.05ms, stddev 2.88ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1122.1,
            "unit": "ms",
            "extra": "min 1120.02ms, stddev 4.25ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.07,
            "unit": "ms",
            "extra": "min 87.01ms, stddev 1.19ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 42.88ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.54ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2346.91,
            "unit": "ms",
            "extra": "min 2327.05ms, stddev 12.41ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2717.01,
            "unit": "ms",
            "extra": "min 2688.04ms, stddev 34.21ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "b5567802952d9f405944dd6c1c2e359ae44c32f2",
          "message": "chore: bump ruff to 0.15.20\n\nIgnore the new preview rule PLW0717 (too many statements in\ntry clause) which fires 129 times across the codebase and is\ntoo strict for our error handling style.",
          "timestamp": "2026-07-04T12:36:10Z",
          "url": "https://github.com/rotki/rotki/commit/b5567802952d9f405944dd6c1c2e359ae44c32f2"
        },
        "date": 1783230318874,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1853.92,
            "unit": "ms",
            "extra": "min 1750.38ms, stddev 637.86ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1299.85,
            "unit": "ms",
            "extra": "min 1224.44ms, stddev 278.51ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.95,
            "unit": "ms",
            "extra": "min 45.95ms, stddev 0.45ms"
          },
          {
            "name": "small/asset_search",
            "value": 86.93,
            "unit": "ms",
            "extra": "min 86.01ms, stddev 0.6ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.91,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.02ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.94ms, stddev 0.43ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 150.95,
            "unit": "ms",
            "extra": "min 149.98ms, stddev 1.2ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 112.99,
            "unit": "ms",
            "extra": "min 112.01ms, stddev 1.29ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1738.95,
            "unit": "ms",
            "extra": "min 1691.58ms, stddev 27.94ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1296.14,
            "unit": "ms",
            "extra": "min 1285.47ms, stddev 20.28ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1132.97,
            "unit": "ms",
            "extra": "min 1126.01ms, stddev 5.02ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1130.94,
            "unit": "ms",
            "extra": "min 1127.97ms, stddev 6.03ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1243.11,
            "unit": "ms",
            "extra": "min 1240.0ms, stddev 6.96ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1117.99,
            "unit": "ms",
            "extra": "min 1111.0ms, stddev 5.62ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85,
            "unit": "ms",
            "extra": "min 84.02ms, stddev 1.14ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.01,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.41ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2340.97,
            "unit": "ms",
            "extra": "min 2320.45ms, stddev 14.37ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2675.95,
            "unit": "ms",
            "extra": "min 2655.96ms, stddev 11.1ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "8ba9b76497577cd6b3be1b2cac410d8eded41aa5",
          "message": "feat: avatars for gwei names\n\nRoute .gwei names in try_download_ens_avatar to the GNS contract,\nwhich implements the same ENS resolver text(bytes32,string) interface,\nand skip the ENS metadata app for their NFT avatars since it only\nknows ENS names, falling back to opensea directly. The frontend needs\nno changes: avatars are requested for the displayed name from the\nmerged name mappings, so they follow the address name priority\nsetting automatically.",
          "timestamp": "2026-07-04T21:05:20Z",
          "url": "https://github.com/rotki/rotki/commit/8ba9b76497577cd6b3be1b2cac410d8eded41aa5"
        },
        "date": 1783317965971,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1856.45,
            "unit": "ms",
            "extra": "min 1854.08ms, stddev 654.65ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1277.39,
            "unit": "ms",
            "extra": "min 1261.52ms, stddev 275.77ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.95,
            "unit": "ms",
            "extra": "min 46.89ms, stddev 0.04ms"
          },
          {
            "name": "small/asset_search",
            "value": 87.99,
            "unit": "ms",
            "extra": "min 86.75ms, stddev 1.08ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.91,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.08ms, stddev 0.39ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 151.99,
            "unit": "ms",
            "extra": "min 149.0ms, stddev 2.71ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 113.01,
            "unit": "ms",
            "extra": "min 111.97ms, stddev 0.83ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1857.61,
            "unit": "ms",
            "extra": "min 1801.1ms, stddev 27.21ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1348.66,
            "unit": "ms",
            "extra": "min 1313.53ms, stddev 16.66ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1145.97,
            "unit": "ms",
            "extra": "min 1135.0ms, stddev 8.66ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1141.06,
            "unit": "ms",
            "extra": "min 1137.05ms, stddev 4.62ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1261.16,
            "unit": "ms",
            "extra": "min 1254.23ms, stddev 4.56ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1124.99,
            "unit": "ms",
            "extra": "min 1120.06ms, stddev 7.8ms"
          },
          {
            "name": "whale/asset_search",
            "value": 88.98,
            "unit": "ms",
            "extra": "min 88.07ms, stddev 1.82ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 43.88,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.55ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.88ms, stddev 0.04ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2343.93,
            "unit": "ms",
            "extra": "min 2322.78ms, stddev 19.11ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2769.95,
            "unit": "ms",
            "extra": "min 2704.04ms, stddev 41.37ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "1cc567fc8fc2174ef94fdb44fc2c43b6ac3953e9",
          "message": "fix: drop duplicate nginx Host header for uvicorn\n\nEach proxied REST/colibri location set `proxy_set_header Host` twice\n($host and $http_host), so nginx forwarded two Host headers. The old\ngevent WSGI server tolerated that; the uvicorn server the gevent-removal\nflip switched to rejects it with \"Invalid HTTP request received.\" (400),\nbreaking every /api and /colibri request in the Docker deployment. Keep a\nsingle Host ($host, matching the /ws location).",
          "timestamp": "2026-07-06T15:15:24Z",
          "url": "https://github.com/rotki/rotki/commit/1cc567fc8fc2174ef94fdb44fc2c43b6ac3953e9"
        },
        "date": 1783403194572,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1554.35,
            "unit": "ms",
            "extra": "min 1541.19ms, stddev 615.88ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1130.53,
            "unit": "ms",
            "extra": "min 1114.73ms, stddev 269.66ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.84,
            "unit": "ms",
            "extra": "min 5.79ms, stddev 0.12ms"
          },
          {
            "name": "small/asset_search",
            "value": 45.76,
            "unit": "ms",
            "extra": "min 44.29ms, stddev 0.78ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 2.16ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.83,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 104.86,
            "unit": "ms",
            "extra": "min 104.56ms, stddev 0.76ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 72.99,
            "unit": "ms",
            "extra": "min 71.9ms, stddev 0.58ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1595,
            "unit": "ms",
            "extra": "min 1542.31ms, stddev 62.28ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1193.53,
            "unit": "ms",
            "extra": "min 1187.6ms, stddev 24.27ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1052.09,
            "unit": "ms",
            "extra": "min 1048.33ms, stddev 3.22ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1051.22,
            "unit": "ms",
            "extra": "min 1046.47ms, stddev 3.26ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1162.81,
            "unit": "ms",
            "extra": "min 1161.66ms, stddev 4.28ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1041.66,
            "unit": "ms",
            "extra": "min 1040.15ms, stddev 3.67ms"
          },
          {
            "name": "whale/asset_search",
            "value": 45.29,
            "unit": "ms",
            "extra": "min 44.98ms, stddev 0.8ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.22,
            "unit": "ms",
            "extra": "min 2.19ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.86,
            "unit": "ms",
            "extra": "min 1.81ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2264.57,
            "unit": "ms",
            "extra": "min 2259.96ms, stddev 7.59ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2592.32,
            "unit": "ms",
            "extra": "min 2586.1ms, stddev 17.14ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a3b0685c9e3fb9f26d0020a0e72b073f8589a9ad",
          "message": "Merge pull request #12549 from yabirgb/vendor-coincurve\n\nVendor what we need from coincurve and bip-utils",
          "timestamp": "2026-07-07T14:28:31Z",
          "url": "https://github.com/rotki/rotki/commit/a3b0685c9e3fb9f26d0020a0e72b073f8589a9ad"
        },
        "date": 1783486336748,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1439.25,
            "unit": "ms",
            "extra": "min 1438.11ms, stddev 643.77ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1057.11,
            "unit": "ms",
            "extra": "min 1048.84ms, stddev 306.74ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.93,
            "unit": "ms",
            "extra": "min 5.86ms, stddev 0.09ms"
          },
          {
            "name": "small/asset_search",
            "value": 45.93,
            "unit": "ms",
            "extra": "min 44.07ms, stddev 1.23ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.29,
            "unit": "ms",
            "extra": "min 2.24ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.82ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 106.43,
            "unit": "ms",
            "extra": "min 105.54ms, stddev 1.13ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 73.27,
            "unit": "ms",
            "extra": "min 70.94ms, stddev 1.26ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1438.82,
            "unit": "ms",
            "extra": "min 1387.21ms, stddev 28.21ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1118.61,
            "unit": "ms",
            "extra": "min 1115.16ms, stddev 6.16ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1059.85,
            "unit": "ms",
            "extra": "min 1056.34ms, stddev 2.3ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1058.04,
            "unit": "ms",
            "extra": "min 1057.29ms, stddev 3.52ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1170.04,
            "unit": "ms",
            "extra": "min 1169.12ms, stddev 1.43ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1050.75,
            "unit": "ms",
            "extra": "min 1048.4ms, stddev 1.64ms"
          },
          {
            "name": "whale/asset_search",
            "value": 44.84,
            "unit": "ms",
            "extra": "min 44.53ms, stddev 0.49ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.32,
            "unit": "ms",
            "extra": "min 2.25ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2280.87,
            "unit": "ms",
            "extra": "min 2274.07ms, stddev 6.35ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2607.06,
            "unit": "ms",
            "extra": "min 2589.26ms, stddev 14.81ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ecb754839accb3f8c23f2c9916f2fbd2f26e41c1",
          "message": "Merge pull request #12555 from yabirgb/clean-deps2\n\nRemove miniupnpc dep and deprecate code",
          "timestamp": "2026-07-08T16:16:51Z",
          "url": "https://github.com/rotki/rotki/commit/ecb754839accb3f8c23f2c9916f2fbd2f26e41c1"
        },
        "date": 1783576307797,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1541.22,
            "unit": "ms",
            "extra": "min 1540.27ms, stddev 940.08ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1616.71,
            "unit": "ms",
            "extra": "min 1615.7ms, stddev 263.82ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.17,
            "unit": "ms",
            "extra": "min 7.11ms, stddev 0.07ms"
          },
          {
            "name": "small/asset_search",
            "value": 44.72,
            "unit": "ms",
            "extra": "min 44.48ms, stddev 0.24ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.35,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.02ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.93,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 106.56,
            "unit": "ms",
            "extra": "min 104.28ms, stddev 15.68ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 75.04,
            "unit": "ms",
            "extra": "min 74.41ms, stddev 36.25ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1591.99,
            "unit": "ms",
            "extra": "min 1541.57ms, stddev 62.74ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1705.01,
            "unit": "ms",
            "extra": "min 1682.17ms, stddev 25.65ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1050.2,
            "unit": "ms",
            "extra": "min 1046.79ms, stddev 6.16ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1039.07,
            "unit": "ms",
            "extra": "min 1036.05ms, stddev 6.32ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1150.59,
            "unit": "ms",
            "extra": "min 1141.43ms, stddev 6.06ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1029.5,
            "unit": "ms",
            "extra": "min 1023.92ms, stddev 6.15ms"
          },
          {
            "name": "whale/asset_search",
            "value": 45.23,
            "unit": "ms",
            "extra": "min 44.54ms, stddev 0.96ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.48,
            "unit": "ms",
            "extra": "min 2.35ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2247.26,
            "unit": "ms",
            "extra": "min 2243.6ms, stddev 18.54ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2550.97,
            "unit": "ms",
            "extra": "min 2527.85ms, stddev 23.93ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "7adf14d4d4df8f02395ad9c7e29c4377b15c2a34",
          "message": "feat: support kinetiq earn vault",
          "timestamp": "2026-07-09T16:23:22Z",
          "url": "https://github.com/rotki/rotki/commit/7adf14d4d4df8f02395ad9c7e29c4377b15c2a34"
        },
        "date": 1783662205352,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1541.27,
            "unit": "ms",
            "extra": "min 1540.14ms, stddev 1005.8ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1649.56,
            "unit": "ms",
            "extra": "min 1648.38ms, stddev 292.48ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.96,
            "unit": "ms",
            "extra": "min 6.94ms, stddev 0.09ms"
          },
          {
            "name": "small/asset_search",
            "value": 44.77,
            "unit": "ms",
            "extra": "min 44.59ms, stddev 0.89ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.3,
            "unit": "ms",
            "extra": "min 2.18ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.85,
            "unit": "ms",
            "extra": "min 1.73ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 97.29,
            "unit": "ms",
            "extra": "min 96.49ms, stddev 41.31ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 69.58,
            "unit": "ms",
            "extra": "min 68.89ms, stddev 0.47ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1540.73,
            "unit": "ms",
            "extra": "min 1538.46ms, stddev 2.43ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1726.07,
            "unit": "ms",
            "extra": "min 1721.54ms, stddev 9.31ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1134.63,
            "unit": "ms",
            "extra": "min 1132.79ms, stddev 2.11ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1126.64,
            "unit": "ms",
            "extra": "min 1125.68ms, stddev 1.59ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1240.84,
            "unit": "ms",
            "extra": "min 1238.25ms, stddev 2.14ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1119.24,
            "unit": "ms",
            "extra": "min 1116.71ms, stddev 1.42ms"
          },
          {
            "name": "whale/asset_search",
            "value": 45.2,
            "unit": "ms",
            "extra": "min 44.91ms, stddev 0.27ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.32,
            "unit": "ms",
            "extra": "min 2.25ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.76ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2407.69,
            "unit": "ms",
            "extra": "min 2398.81ms, stddev 6.66ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2670.44,
            "unit": "ms",
            "extra": "min 2664.62ms, stddev 6.31ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "647792ebd4bd7fa4287138845e090d46e041c90b",
          "message": "Merge pull request #12576 from yabirgb/spendle\n\nDecode spendle events",
          "timestamp": "2026-07-10T16:16:54Z",
          "url": "https://github.com/rotki/rotki/commit/647792ebd4bd7fa4287138845e090d46e041c90b"
        },
        "date": 1783745288155,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1594.87,
            "unit": "ms",
            "extra": "min 1541.63ms, stddev 1015.88ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1668.34,
            "unit": "ms",
            "extra": "min 1657.99ms, stddev 291.17ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.04,
            "unit": "ms",
            "extra": "min 7.01ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 45.15,
            "unit": "ms",
            "extra": "min 44.71ms, stddev 0.36ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.23,
            "unit": "ms",
            "extra": "min 2.19ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.92,
            "unit": "ms",
            "extra": "min 1.73ms, stddev 0.11ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 99.55,
            "unit": "ms",
            "extra": "min 98.5ms, stddev 3.2ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 69.94,
            "unit": "ms",
            "extra": "min 69.3ms, stddev 13.37ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1594.78,
            "unit": "ms",
            "extra": "min 1593.82ms, stddev 1.29ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1742.01,
            "unit": "ms",
            "extra": "min 1732.91ms, stddev 12.11ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1142.93,
            "unit": "ms",
            "extra": "min 1138.56ms, stddev 4.98ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1138.94,
            "unit": "ms",
            "extra": "min 1136.17ms, stddev 2.38ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1247,
            "unit": "ms",
            "extra": "min 1245.83ms, stddev 1.96ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1126.07,
            "unit": "ms",
            "extra": "min 1121.76ms, stddev 4.36ms"
          },
          {
            "name": "whale/asset_search",
            "value": 46.12,
            "unit": "ms",
            "extra": "min 45.15ms, stddev 0.84ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.35ms, stddev 0.04ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.04ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2426.08,
            "unit": "ms",
            "extra": "min 2417.55ms, stddev 11.94ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2713.37,
            "unit": "ms",
            "extra": "min 2693.17ms, stddev 17.05ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "a2beea6a99fe57633e457e931fc828a6e60148d5",
          "message": "fix: CoinEx trade filtering, fees and market caching\n\n- Filter finished orders by time client-side since /spot/finished-order\n  has no start_time/end_time arguments (they were sent but are not part\n  of the API), and skip trades in delisted/unknown markets with a clear\n  error instead of a per-trade KeyError message.\n- Use actual_amount for withdrawals since amount includes the fee,\n  which is tracked as a separate fee event. Using amount double\n  counted the fee.\n- Cache the spot market map on the instance instead of re-downloading\n  and re-resolving ~thousands of assets on every history query.\n- Follow pagination.has_next instead of assuming pages of max limit,\n  guarding against a lower server-side page size silently truncating\n  history.\n- Accept both int and string millisecond timestamps since the docs\n  examples show both forms.\n- Record both base and quote trade fees when both are non-zero.\n- Guard against zero filled_amount, check HTTP status before parsing\n  the body, use lazy logging args and fix test typing/import order.\n- keep CoinEx api key in session headers",
          "timestamp": "2026-07-10T14:31:49Z",
          "url": "https://github.com/rotki/rotki/commit/a2beea6a99fe57633e457e931fc828a6e60148d5"
        },
        "date": 1783832404159,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1759.17,
            "unit": "ms",
            "extra": "min 1753.49ms, stddev 1032.97ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1784.92,
            "unit": "ms",
            "extra": "min 1755.97ms, stddev 303.35ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 8.17,
            "unit": "ms",
            "extra": "min 7.16ms, stddev 0.75ms"
          },
          {
            "name": "small/asset_search",
            "value": 48.31,
            "unit": "ms",
            "extra": "min 46.86ms, stddev 2.31ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.32,
            "unit": "ms",
            "extra": "min 2.26ms, stddev 0.43ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.8,
            "unit": "ms",
            "extra": "min 1.77ms, stddev 0.22ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 106.1,
            "unit": "ms",
            "extra": "min 103.89ms, stddev 2.87ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 73.71,
            "unit": "ms",
            "extra": "min 72.28ms, stddev 1.7ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1701.12,
            "unit": "ms",
            "extra": "min 1645.81ms, stddev 30.78ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1810.92,
            "unit": "ms",
            "extra": "min 1794.14ms, stddev 17.77ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1154.78,
            "unit": "ms",
            "extra": "min 1150.28ms, stddev 3.69ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1145.57,
            "unit": "ms",
            "extra": "min 1145.22ms, stddev 2.43ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1264.79,
            "unit": "ms",
            "extra": "min 1263.12ms, stddev 0.91ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1140.89,
            "unit": "ms",
            "extra": "min 1137.73ms, stddev 3.8ms"
          },
          {
            "name": "whale/asset_search",
            "value": 49.77,
            "unit": "ms",
            "extra": "min 48.82ms, stddev 1.03ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.48,
            "unit": "ms",
            "extra": "min 2.4ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.81ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2463,
            "unit": "ms",
            "extra": "min 2445.19ms, stddev 9.37ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2839.8,
            "unit": "ms",
            "extra": "min 2824.17ms, stddev 11.28ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "a2beea6a99fe57633e457e931fc828a6e60148d5",
          "message": "fix: CoinEx trade filtering, fees and market caching\n\n- Filter finished orders by time client-side since /spot/finished-order\n  has no start_time/end_time arguments (they were sent but are not part\n  of the API), and skip trades in delisted/unknown markets with a clear\n  error instead of a per-trade KeyError message.\n- Use actual_amount for withdrawals since amount includes the fee,\n  which is tracked as a separate fee event. Using amount double\n  counted the fee.\n- Cache the spot market map on the instance instead of re-downloading\n  and re-resolving ~thousands of assets on every history query.\n- Follow pagination.has_next instead of assuming pages of max limit,\n  guarding against a lower server-side page size silently truncating\n  history.\n- Accept both int and string millisecond timestamps since the docs\n  examples show both forms.\n- Record both base and quote trade fees when both are non-zero.\n- Guard against zero filled_amount, check HTTP status before parsing\n  the body, use lazy logging args and fix test typing/import order.\n- keep CoinEx api key in session headers",
          "timestamp": "2026-07-10T14:31:49Z",
          "url": "https://github.com/rotki/rotki/commit/a2beea6a99fe57633e457e931fc828a6e60148d5"
        },
        "date": 1783919163931,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1598.73,
            "unit": "ms",
            "extra": "min 1594.89ms, stddev 912.6ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1649.78,
            "unit": "ms",
            "extra": "min 1632.24ms, stddev 279.82ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.28,
            "unit": "ms",
            "extra": "min 7.19ms, stddev 0.04ms"
          },
          {
            "name": "small/asset_search",
            "value": 45.46,
            "unit": "ms",
            "extra": "min 44.85ms, stddev 0.58ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.38ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.01,
            "unit": "ms",
            "extra": "min 1.96ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 109.98,
            "unit": "ms",
            "extra": "min 108.77ms, stddev 1.12ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 76.84,
            "unit": "ms",
            "extra": "min 75.88ms, stddev 0.92ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1595.4,
            "unit": "ms",
            "extra": "min 1593.1ms, stddev 2.44ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1720.49,
            "unit": "ms",
            "extra": "min 1719.81ms, stddev 6.56ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1064.3,
            "unit": "ms",
            "extra": "min 1056.53ms, stddev 5.18ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1051.49,
            "unit": "ms",
            "extra": "min 1048.44ms, stddev 2.31ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1160,
            "unit": "ms",
            "extra": "min 1158.68ms, stddev 6.32ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1042.53,
            "unit": "ms",
            "extra": "min 1037.78ms, stddev 5.25ms"
          },
          {
            "name": "whale/asset_search",
            "value": 46.25,
            "unit": "ms",
            "extra": "min 44.92ms, stddev 0.71ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.38ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2270.33,
            "unit": "ms",
            "extra": "min 2257.02ms, stddev 8.2ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2564.61,
            "unit": "ms",
            "extra": "min 2558.0ms, stddev 8.92ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "caa9c829f262992c0fc9266e7a8e926ffc31496a",
          "message": "test(frontend): add wallet store and walletconnect coverage",
          "timestamp": "2026-07-13T13:10:51Z",
          "url": "https://github.com/rotki/rotki/commit/caa9c829f262992c0fc9266e7a8e926ffc31496a"
        },
        "date": 1784003582403,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1651.49,
            "unit": "ms",
            "extra": "min 1648.73ms, stddev 964.75ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1252.36,
            "unit": "ms",
            "extra": "min 1244.77ms, stddev 281.36ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.86,
            "unit": "ms",
            "extra": "min 5.72ms, stddev 0.24ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.53,
            "unit": "ms",
            "extra": "min 39.7ms, stddev 1.21ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.37,
            "unit": "ms",
            "extra": "min 2.34ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 110.72,
            "unit": "ms",
            "extra": "min 108.8ms, stddev 0.98ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 78.26,
            "unit": "ms",
            "extra": "min 77.86ms, stddev 0.94ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1701.33,
            "unit": "ms",
            "extra": "min 1652.66ms, stddev 26.9ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1351.62,
            "unit": "ms",
            "extra": "min 1316.05ms, stddev 16.08ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1057.33,
            "unit": "ms",
            "extra": "min 1053.02ms, stddev 3.79ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1056.71,
            "unit": "ms",
            "extra": "min 1053.14ms, stddev 2.41ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1165.56,
            "unit": "ms",
            "extra": "min 1162.38ms, stddev 2.27ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1046.3,
            "unit": "ms",
            "extra": "min 1045.26ms, stddev 1.74ms"
          },
          {
            "name": "whale/asset_search",
            "value": 43.04,
            "unit": "ms",
            "extra": "min 42.33ms, stddev 1.2ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.41,
            "unit": "ms",
            "extra": "min 2.36ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2,
            "unit": "ms",
            "extra": "min 1.98ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2293.27,
            "unit": "ms",
            "extra": "min 2291.2ms, stddev 5.75ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2652.51,
            "unit": "ms",
            "extra": "min 2643.91ms, stddev 6.85ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "f49d7ec2f6a1d71da5b9c29ba5b95aae459d4f48",
          "message": "test(frontend): cover account management and migration\n\nCover useBlockchainAccountManagement (single/multiple evm + account\naddition dispatch, task-running guard, no-new-address notify, xpub) and\nuseAccountMigration (deferred/immediate migration, chain filtering).",
          "timestamp": "2026-07-14T12:04:38Z",
          "url": "https://github.com/rotki/rotki/commit/f49d7ec2f6a1d71da5b9c29ba5b95aae459d4f48"
        },
        "date": 1784089979489,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1596.88,
            "unit": "ms",
            "extra": "min 1594.06ms, stddev 1002.69ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1248.89,
            "unit": "ms",
            "extra": "min 1235.06ms, stddev 286.19ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.63,
            "unit": "ms",
            "extra": "min 5.61ms, stddev 0.03ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.05,
            "unit": "ms",
            "extra": "min 39.58ms, stddev 0.52ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.29,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.12ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.84,
            "unit": "ms",
            "extra": "min 1.71ms, stddev 0.11ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 96.86,
            "unit": "ms",
            "extra": "min 95.76ms, stddev 1.31ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 67.78,
            "unit": "ms",
            "extra": "min 67.27ms, stddev 0.77ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1593.9,
            "unit": "ms",
            "extra": "min 1542.32ms, stddev 27.61ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1325.19,
            "unit": "ms",
            "extra": "min 1319.94ms, stddev 7.57ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1134.84,
            "unit": "ms",
            "extra": "min 1128.13ms, stddev 3.97ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1131.12,
            "unit": "ms",
            "extra": "min 1130.31ms, stddev 3.88ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1249.95,
            "unit": "ms",
            "extra": "min 1243.74ms, stddev 5.18ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1129.6,
            "unit": "ms",
            "extra": "min 1124.64ms, stddev 3.12ms"
          },
          {
            "name": "whale/asset_search",
            "value": 42.41,
            "unit": "ms",
            "extra": "min 40.51ms, stddev 1.29ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.22,
            "unit": "ms",
            "extra": "min 2.13ms, stddev 0.17ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.75,
            "unit": "ms",
            "extra": "min 1.74ms, stddev 0.11ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2441.81,
            "unit": "ms",
            "extra": "min 2437.75ms, stddev 9.86ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2772.89,
            "unit": "ms",
            "extra": "min 2758.76ms, stddev 10.03ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "914cfb91fe1448770ef2cf76d3ba7f019c30850c",
          "message": "feat(settings): derive search from the registry\n\nThe settings search is now fully derived from the settings registry: the\nper-tab getXTab builders and the hand-written search list are gone. A\nsetting's registry `search` block drives both its search row and its\nscroll-target anchor, and each settings tab's route/label/icon comes from\nits page `nav` meta.\n\nSettingsItem resolves its DOM id (and fallback title) from `setting-key`;\na composite item wrapping several settings under one anchor passes the\nrepresentative key. Rows with no registry value (change password, purge\ndata, rpc nodes, ...) live in a new `settingsActions` registry and resolve\nthrough a shared `anchorId(key)` helper, via `action-key` on a SettingsItem\nor `:id=\"anchorId('...')\"` on a bare section. No template restates a\nSettingsHighlightIds value anymore.\n\nA derived invariant - every highlight id is owned by exactly one of the\nsetting or action registries - replaces the hand-kept keyless allowlist.\n\nAdds unit coverage for the actions registry and the SettingsItem action-key\npath, plus an e2e spec that drives the search palette end to end.",
          "timestamp": "2026-07-15T16:45:23Z",
          "url": "https://github.com/rotki/rotki/commit/914cfb91fe1448770ef2cf76d3ba7f019c30850c"
        },
        "date": 1784177097613,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1595.39,
            "unit": "ms",
            "extra": "min 1593.65ms, stddev 950.44ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1255.03,
            "unit": "ms",
            "extra": "min 1224.11ms, stddev 270.96ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.93,
            "unit": "ms",
            "extra": "min 5.9ms, stddev 0.02ms"
          },
          {
            "name": "small/asset_search",
            "value": 39.42,
            "unit": "ms",
            "extra": "min 39.09ms, stddev 0.29ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.39,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.12ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 106.6,
            "unit": "ms",
            "extra": "min 105.74ms, stddev 0.91ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 80.42,
            "unit": "ms",
            "extra": "min 77.76ms, stddev 1.54ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1648.61,
            "unit": "ms",
            "extra": "min 1596.07ms, stddev 24.5ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1333.46,
            "unit": "ms",
            "extra": "min 1307.8ms, stddev 20.71ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1050.71,
            "unit": "ms",
            "extra": "min 1045.91ms, stddev 4.19ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1048.76,
            "unit": "ms",
            "extra": "min 1047.09ms, stddev 4.63ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1159.68,
            "unit": "ms",
            "extra": "min 1157.74ms, stddev 1.3ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1046.14,
            "unit": "ms",
            "extra": "min 1039.04ms, stddev 4.37ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.24,
            "unit": "ms",
            "extra": "min 40.52ms, stddev 0.61ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.4,
            "unit": "ms",
            "extra": "min 2.28ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2295.91,
            "unit": "ms",
            "extra": "min 2266.39ms, stddev 13.89ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2613.82,
            "unit": "ms",
            "extra": "min 2603.35ms, stddev 26.31ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yabir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "yabirgb@gmail.com"
          },
          "id": "7e019c445e5b30b2fa10e060584b0c1f003ede47",
          "message": "Vendor windows signal and remove pywin dep",
          "timestamp": "2026-07-16T14:51:52Z",
          "url": "https://github.com/rotki/rotki/commit/7e019c445e5b30b2fa10e060584b0c1f003ede47"
        },
        "date": 1784263668885,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1691.31,
            "unit": "ms",
            "extra": "min 1689.5ms, stddev 1437.45ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1232.74,
            "unit": "ms",
            "extra": "min 1215.88ms, stddev 380.59ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.74,
            "unit": "ms",
            "extra": "min 5.48ms, stddev 0.21ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.82,
            "unit": "ms",
            "extra": "min 34.94ms, stddev 1.23ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 2.13ms, stddev 0.36ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.78,
            "unit": "ms",
            "extra": "min 1.74ms, stddev 0.15ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 119.46,
            "unit": "ms",
            "extra": "min 117.25ms, stddev 14.13ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 82.06,
            "unit": "ms",
            "extra": "min 80.76ms, stddev 0.99ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1692.55,
            "unit": "ms",
            "extra": "min 1690.64ms, stddev 45.5ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1319.97,
            "unit": "ms",
            "extra": "min 1302.96ms, stddev 14.43ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1056.75,
            "unit": "ms",
            "extra": "min 1055.72ms, stddev 7.91ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1058.9,
            "unit": "ms",
            "extra": "min 1054.45ms, stddev 4.29ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1171.68,
            "unit": "ms",
            "extra": "min 1165.86ms, stddev 6.2ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1050.47,
            "unit": "ms",
            "extra": "min 1049.34ms, stddev 3.63ms"
          },
          {
            "name": "whale/asset_search",
            "value": 37.24,
            "unit": "ms",
            "extra": "min 35.61ms, stddev 1.22ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.26,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.77,
            "unit": "ms",
            "extra": "min 1.73ms, stddev 0.03ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2345.04,
            "unit": "ms",
            "extra": "min 2327.39ms, stddev 14.42ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2684.86,
            "unit": "ms",
            "extra": "min 2651.43ms, stddev 21.95ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "cd3722d62d9fe67775b61f156a70846389d4a893",
          "message": "feat: decode GnosisDAO GIP-151 treasury redemption on gnosis chain",
          "timestamp": "2026-07-17T16:25:00Z",
          "url": "https://github.com/rotki/rotki/commit/cd3722d62d9fe67775b61f156a70846389d4a893"
        },
        "date": 1784349074893,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1754.2,
            "unit": "ms",
            "extra": "min 1743.81ms, stddev 1639.15ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1279.64,
            "unit": "ms",
            "extra": "min 1267.34ms, stddev 400.94ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.24,
            "unit": "ms",
            "extra": "min 6.15ms, stddev 0.15ms"
          },
          {
            "name": "small/asset_search",
            "value": 38.1,
            "unit": "ms",
            "extra": "min 37.76ms, stddev 0.24ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.4,
            "unit": "ms",
            "extra": "min 2.13ms, stddev 0.16ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.85,
            "unit": "ms",
            "extra": "min 1.65ms, stddev 0.13ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.54,
            "unit": "ms",
            "extra": "min 122.24ms, stddev 2.74ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.11,
            "unit": "ms",
            "extra": "min 84.4ms, stddev 1.21ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1693.99,
            "unit": "ms",
            "extra": "min 1689.23ms, stddev 23.65ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1306.76,
            "unit": "ms",
            "extra": "min 1303.51ms, stddev 29.62ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1056.68,
            "unit": "ms",
            "extra": "min 1048.76ms, stddev 5.43ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1059.6,
            "unit": "ms",
            "extra": "min 1050.51ms, stddev 5.6ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1164.63,
            "unit": "ms",
            "extra": "min 1158.75ms, stddev 6.67ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1048.24,
            "unit": "ms",
            "extra": "min 1039.47ms, stddev 5.18ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.56,
            "unit": "ms",
            "extra": "min 34.72ms, stddev 0.46ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.25,
            "unit": "ms",
            "extra": "min 2.08ms, stddev 0.09ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.87,
            "unit": "ms",
            "extra": "min 1.66ms, stddev 0.12ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2343.51,
            "unit": "ms",
            "extra": "min 2335.68ms, stddev 5.39ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2653.94,
            "unit": "ms",
            "extra": "min 2636.32ms, stddev 21.69ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "cd3722d62d9fe67775b61f156a70846389d4a893",
          "message": "feat: decode GnosisDAO GIP-151 treasury redemption on gnosis chain",
          "timestamp": "2026-07-17T16:25:00Z",
          "url": "https://github.com/rotki/rotki/commit/cd3722d62d9fe67775b61f156a70846389d4a893"
        },
        "date": 1784436839407,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1279.17,
            "unit": "ms",
            "extra": "min 1275.85ms, stddev 1162.27ms"
          },
          {
            "name": "small/user_unlock",
            "value": 964.41,
            "unit": "ms",
            "extra": "min 950.42ms, stddev 296.77ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.08,
            "unit": "ms",
            "extra": "min 4.03ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 27.21,
            "unit": "ms",
            "extra": "min 26.91ms, stddev 0.2ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.58ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.29,
            "unit": "ms",
            "extra": "min 1.27ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 80.74,
            "unit": "ms",
            "extra": "min 80.12ms, stddev 1.01ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 55.67,
            "unit": "ms",
            "extra": "min 54.1ms, stddev 34.44ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1278.21,
            "unit": "ms",
            "extra": "min 1277.21ms, stddev 21.57ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1019.25,
            "unit": "ms",
            "extra": "min 1008.48ms, stddev 196.92ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 885.62,
            "unit": "ms",
            "extra": "min 884.64ms, stddev 1.38ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 886.1,
            "unit": "ms",
            "extra": "min 882.58ms, stddev 1.61ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 973.55,
            "unit": "ms",
            "extra": "min 971.39ms, stddev 4.59ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 877.16,
            "unit": "ms",
            "extra": "min 875.88ms, stddev 1.99ms"
          },
          {
            "name": "whale/asset_search",
            "value": 27.48,
            "unit": "ms",
            "extra": "min 27.11ms, stddev 0.28ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.58,
            "unit": "ms",
            "extra": "min 1.52ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.23,
            "unit": "ms",
            "extra": "min 1.21ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1907.08,
            "unit": "ms",
            "extra": "min 1903.71ms, stddev 3.68ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2232.37,
            "unit": "ms",
            "extra": "min 2177.26ms, stddev 73.86ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "f1b6736a3ebaba23872904b4d85ab5431a2b98b2",
          "message": "fix: annotate touched_indices for mypy\n\nmypy can no longer infer the empty set's element type since the\nexact-page pagination fix reads the set before the first add call.\n\nClaude-Session: https://claude.ai/code/session_01WUGaBfx2snxLFx86TWKaMB",
          "timestamp": "2026-07-19T13:09:39Z",
          "url": "https://github.com/rotki/rotki/commit/f1b6736a3ebaba23872904b4d85ab5431a2b98b2"
        },
        "date": 1784524299576,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1693.77,
            "unit": "ms",
            "extra": "min 1636.43ms, stddev 1412.64ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1213.69,
            "unit": "ms",
            "extra": "min 1210.59ms, stddev 374.48ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.63,
            "unit": "ms",
            "extra": "min 5.51ms, stddev 0.09ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.48,
            "unit": "ms",
            "extra": "min 34.12ms, stddev 0.39ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 116.88,
            "unit": "ms",
            "extra": "min 115.75ms, stddev 0.96ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 79.47,
            "unit": "ms",
            "extra": "min 78.79ms, stddev 0.91ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1640.38,
            "unit": "ms",
            "extra": "min 1634.7ms, stddev 30.17ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1286.33,
            "unit": "ms",
            "extra": "min 1276.79ms, stddev 4.42ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1047.24,
            "unit": "ms",
            "extra": "min 1044.71ms, stddev 4.73ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1050.07,
            "unit": "ms",
            "extra": "min 1047.32ms, stddev 4.79ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1160.51,
            "unit": "ms",
            "extra": "min 1155.24ms, stddev 5.67ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1042.72,
            "unit": "ms",
            "extra": "min 1037.68ms, stddev 5.98ms"
          },
          {
            "name": "whale/asset_search",
            "value": 34.88,
            "unit": "ms",
            "extra": "min 34.26ms, stddev 0.72ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.21,
            "unit": "ms",
            "extra": "min 2.08ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.64ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2335.7,
            "unit": "ms",
            "extra": "min 2316.44ms, stddev 12.01ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2629.2,
            "unit": "ms",
            "extra": "min 2621.72ms, stddev 10.81ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "b8733296abd13f15fbdcec7cad0b28a85a582022",
          "message": "feat: resolve bridge legs as external on both sides",
          "timestamp": "2026-07-20T16:21:24Z",
          "url": "https://github.com/rotki/rotki/commit/b8733296abd13f15fbdcec7cad0b28a85a582022"
        },
        "date": 1784609604496,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1639.02,
            "unit": "ms",
            "extra": "min 1633.65ms, stddev 1429.43ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1213.42,
            "unit": "ms",
            "extra": "min 1208.23ms, stddev 373.21ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.69,
            "unit": "ms",
            "extra": "min 5.49ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.38,
            "unit": "ms",
            "extra": "min 34.08ms, stddev 0.33ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.75,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 115.25,
            "unit": "ms",
            "extra": "min 114.06ms, stddev 2.17ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 80.61,
            "unit": "ms",
            "extra": "min 79.29ms, stddev 0.81ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1691.65,
            "unit": "ms",
            "extra": "min 1634.41ms, stddev 32.11ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1302.05,
            "unit": "ms",
            "extra": "min 1279.14ms, stddev 15.93ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1054.32,
            "unit": "ms",
            "extra": "min 1048.18ms, stddev 4.02ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1050.98,
            "unit": "ms",
            "extra": "min 1048.61ms, stddev 5.2ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1159.81,
            "unit": "ms",
            "extra": "min 1154.3ms, stddev 6.75ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1042.97,
            "unit": "ms",
            "extra": "min 1039.31ms, stddev 5.07ms"
          },
          {
            "name": "whale/asset_search",
            "value": 34.91,
            "unit": "ms",
            "extra": "min 34.86ms, stddev 1.07ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.21,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.71,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2322.48,
            "unit": "ms",
            "extra": "min 2309.43ms, stddev 17.54ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2638.09,
            "unit": "ms",
            "extra": "min 2617.24ms, stddev 26.14ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bf4976168b293e9a9b0c2f043b0ca1ea96dab2f3",
          "message": "Merge pull request #12638 from yabirgb/dbupgrades\n\nAdd kraken in the defaults for oracles and remove stale files",
          "timestamp": "2026-07-21T21:07:31Z",
          "url": "https://github.com/rotki/rotki/commit/bf4976168b293e9a9b0c2f043b0ca1ea96dab2f3"
        },
        "date": 1784695952085,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1642.19,
            "unit": "ms",
            "extra": "min 1636.6ms, stddev 1536.52ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1212.36,
            "unit": "ms",
            "extra": "min 1201.19ms, stddev 367.02ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.52,
            "unit": "ms",
            "extra": "min 5.45ms, stddev 0.14ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.21,
            "unit": "ms",
            "extra": "min 33.98ms, stddev 0.13ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 2.0ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.69,
            "unit": "ms",
            "extra": "min 1.64ms, stddev 0.11ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 114.78,
            "unit": "ms",
            "extra": "min 112.19ms, stddev 1.6ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 78.01,
            "unit": "ms",
            "extra": "min 77.68ms, stddev 0.27ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1650.28,
            "unit": "ms",
            "extra": "min 1635.25ms, stddev 30.0ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1286.72,
            "unit": "ms",
            "extra": "min 1273.58ms, stddev 10.73ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1037.71,
            "unit": "ms",
            "extra": "min 1030.9ms, stddev 4.65ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1040.9,
            "unit": "ms",
            "extra": "min 1032.9ms, stddev 4.03ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1143.91,
            "unit": "ms",
            "extra": "min 1141.57ms, stddev 6.1ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1029.65,
            "unit": "ms",
            "extra": "min 1018.68ms, stddev 9.29ms"
          },
          {
            "name": "whale/asset_search",
            "value": 34.98,
            "unit": "ms",
            "extra": "min 34.43ms, stddev 1.43ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.11ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.72,
            "unit": "ms",
            "extra": "min 1.61ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2308.14,
            "unit": "ms",
            "extra": "min 2302.66ms, stddev 10.06ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2630.92,
            "unit": "ms",
            "extra": "min 2593.74ms, stddev 26.23ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "52070100bc0c33c18c14d5c0e4df018e829dcc02",
          "message": "Merge pull request #12656 from yabirgb/bundle-mcp\n\nMove MCP to the main dependencies of the project",
          "timestamp": "2026-07-22T16:16:58Z",
          "url": "https://github.com/rotki/rotki/commit/52070100bc0c33c18c14d5c0e4df018e829dcc02"
        },
        "date": 1784782680437,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1591.58,
            "unit": "ms",
            "extra": "min 1584.8ms, stddev 1604.08ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1219.48,
            "unit": "ms",
            "extra": "min 1215.3ms, stddev 378.11ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.33,
            "unit": "ms",
            "extra": "min 5.14ms, stddev 0.16ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.24,
            "unit": "ms",
            "extra": "min 34.89ms, stddev 0.69ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.64,
            "unit": "ms",
            "extra": "min 1.5ms, stddev 0.13ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 103.71,
            "unit": "ms",
            "extra": "min 103.18ms, stddev 0.49ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 69.74,
            "unit": "ms",
            "extra": "min 68.62ms, stddev 0.76ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1587.38,
            "unit": "ms",
            "extra": "min 1586.0ms, stddev 3.39ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1286.75,
            "unit": "ms",
            "extra": "min 1282.39ms, stddev 14.88ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1131.9,
            "unit": "ms",
            "extra": "min 1123.09ms, stddev 4.08ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1130.47,
            "unit": "ms",
            "extra": "min 1122.72ms, stddev 4.4ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1242.98,
            "unit": "ms",
            "extra": "min 1240.97ms, stddev 1.85ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1119.04,
            "unit": "ms",
            "extra": "min 1117.04ms, stddev 3.19ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.49,
            "unit": "ms",
            "extra": "min 35.22ms, stddev 0.94ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.63,
            "unit": "ms",
            "extra": "min 1.56ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2460.78,
            "unit": "ms",
            "extra": "min 2437.34ms, stddev 12.68ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2749.46,
            "unit": "ms",
            "extra": "min 2742.12ms, stddev 5.13ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4553441e10388f0cd7f7754f2400cfb46d7d55d4",
          "message": "Merge pull request #12671 from yabirgb/duplicate-address\n\nAdd test for special case of tx addresses",
          "timestamp": "2026-07-23T20:03:57Z",
          "url": "https://github.com/rotki/rotki/commit/4553441e10388f0cd7f7754f2400cfb46d7d55d4"
        },
        "date": 1784868813167,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1179.31,
            "unit": "ms",
            "extra": "min 1074.61ms, stddev 1049.53ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1156.49,
            "unit": "ms",
            "extra": "min 841.91ms, stddev 298.44ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.02,
            "unit": "ms",
            "extra": "min 3.89ms, stddev 0.54ms"
          },
          {
            "name": "small/asset_search",
            "value": 23.1,
            "unit": "ms",
            "extra": "min 22.53ms, stddev 3.53ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.48,
            "unit": "ms",
            "extra": "min 1.35ms, stddev 0.29ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.18,
            "unit": "ms",
            "extra": "min 1.1ms, stddev 0.19ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 67.36,
            "unit": "ms",
            "extra": "min 66.53ms, stddev 9.3ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 53.01,
            "unit": "ms",
            "extra": "min 46.74ms, stddev 65.67ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1175.98,
            "unit": "ms",
            "extra": "min 1125.74ms, stddev 104.36ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 978.48,
            "unit": "ms",
            "extra": "min 911.53ms, stddev 188.74ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 787.25,
            "unit": "ms",
            "extra": "min 762.92ms, stddev 12.82ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 795.25,
            "unit": "ms",
            "extra": "min 761.66ms, stddev 54.98ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 873.42,
            "unit": "ms",
            "extra": "min 837.19ms, stddev 17.27ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 786.15,
            "unit": "ms",
            "extra": "min 755.46ms, stddev 17.63ms"
          },
          {
            "name": "whale/asset_search",
            "value": 23.52,
            "unit": "ms",
            "extra": "min 22.81ms, stddev 1.2ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.65,
            "unit": "ms",
            "extra": "min 1.44ms, stddev 0.17ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.21,
            "unit": "ms",
            "extra": "min 1.13ms, stddev 0.12ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1703.26,
            "unit": "ms",
            "extra": "min 1631.27ms, stddev 35.52ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2259.98,
            "unit": "ms",
            "extra": "min 2153.33ms, stddev 99.64ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "0055beb3dd824eab95319e37a0298b329aa65b47",
          "message": "feat: decode solana stake program transactions\n\nAdd a decoder module for the native Solana Stake program, covering its\nfull instruction set. Previously staking transactions appeared as\nnear-empty events (fee only), since the base decoder only handles plain\nsystem transfers and SPL token transfers.\n\nDecoded events:\n- Initialize(Checked)/DelegateStake: staking deposit with the amount\n  recovered from the funding instruction in the same transaction\n  (createAccount, createAccountWithSeed parsing the variable-length\n  seed, or a plain transfer whose decoded spend event is transformed\n  in place). Delegating an account funded earlier yields an\n  informational event since the amount is not in the transaction.\n- Withdraw: unstake event with the amount from the instruction data.\n- Deactivate: informational start-of-unstaking event.\n- Split: deposit for the new account's rent-exempt reserve plus an\n  informational split event.\n- Merge, SetLockup(Checked), MoveStake/MoveLamports and all four\n  Authorize variants: informational events. Authority changes are\n  emitted when either the old or the new authority is tracked, so both\n  sides of a stake account sale see them.\n- GetMinimumDelegation, DeactivateDelinquent and Redelegate produce no\n  events (read-only, permissionless or retired).\n\nInstruction tags are parsed as a bincode enum via an IntEnum. Events\nuse the existing STAKING deposit/remove combos and a new solana-stake\ncounterparty rendered with the existing solana.svg icon.\n\nTests cover six real mainnet transactions: create+delegate, deactivate,\ndurable-nonce withdraw, a stake account sale (authorize x2 + payment),\na split funded via createAccountWithSeed, and a merge. They are not yet\nVCRed and query mainnet-beta live.\n\nNote: epoch rewards are credited by the runtime without transactions,\nso they cannot be decoded and would need a separate query task. SPL\nstake pool (liquid staking) deposits are a separate program and are\nnot covered by this module.",
          "timestamp": "2026-07-24T20:07:36Z",
          "url": "https://github.com/rotki/rotki/commit/0055beb3dd824eab95319e37a0298b329aa65b47"
        },
        "date": 1784955013397,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1640.23,
            "unit": "ms",
            "extra": "min 1588.02ms, stddev 1620.46ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1209.68,
            "unit": "ms",
            "extra": "min 1200.08ms, stddev 389.95ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.26,
            "unit": "ms",
            "extra": "min 5.22ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.8,
            "unit": "ms",
            "extra": "min 34.35ms, stddev 0.31ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 1.96ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.64,
            "unit": "ms",
            "extra": "min 1.57ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 102.53,
            "unit": "ms",
            "extra": "min 101.36ms, stddev 0.77ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 69.26,
            "unit": "ms",
            "extra": "min 68.01ms, stddev 0.87ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1595.31,
            "unit": "ms",
            "extra": "min 1588.12ms, stddev 21.77ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1279.18,
            "unit": "ms",
            "extra": "min 1273.29ms, stddev 5.58ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1125.81,
            "unit": "ms",
            "extra": "min 1120.82ms, stddev 4.35ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1129.12,
            "unit": "ms",
            "extra": "min 1125.06ms, stddev 2.18ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1242.67,
            "unit": "ms",
            "extra": "min 1236.23ms, stddev 4.79ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1121.6,
            "unit": "ms",
            "extra": "min 1115.6ms, stddev 4.15ms"
          },
          {
            "name": "whale/asset_search",
            "value": 34.88,
            "unit": "ms",
            "extra": "min 34.63ms, stddev 0.65ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.02ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.53ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2706.96,
            "unit": "ms",
            "extra": "min 2696.38ms, stddev 8.85ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2740.87,
            "unit": "ms",
            "extra": "min 2731.26ms, stddev 6.01ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "02259fa94b29adab0704b630e29457f7bbf99fba",
          "message": "refactor: cut the remaining complexity offenders\n\nTakes the rule to zero. The same shapes as the previous pass, with two\nrecurring causes.\n\nDefaulted and optional fields: iterateAssets and enqueue counted their\ndefaults as branches, and the Lido row builder paid for one optional\nchain per metric. Those resolve once, through a defaults constant or a\nhelper that flattens the optional groups.\n\nGuards ahead of the work: gas estimation, online event queries, the\naccount-form key warnings and the purge dispatch all led with a stack of\npreconditions. Each is now a named question, so the function that follows\nreads as the work rather than the eligibility.\n\nTwo sign-in steps and two export outcomes were duplicated blocks that\ncollapse into one helper each.\n\nbalance-transformations breached the line cap once its collection\ngrouping was extracted, so the pure part moves to balance-grouping.ts,\ntaking the protocol sorting and the two balance types that only it and\nits callers need.\n\nThree of these lost TypeScript narrowing on extraction, since a boolean\nhelper discards what an inline `in` or discriminant check proves. The\nsign-in reporter is a type predicate, and the xpub and group checks stay\nat the sites that depend on them.",
          "timestamp": "2026-07-26T01:23:32Z",
          "url": "https://github.com/rotki/rotki/commit/02259fa94b29adab0704b630e29457f7bbf99fba"
        },
        "date": 1785042259346,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1584.21,
            "unit": "ms",
            "extra": "min 1381.44ms, stddev 1406.65ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1144.58,
            "unit": "ms",
            "extra": "min 1139.88ms, stddev 431.28ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.03,
            "unit": "ms",
            "extra": "min 5.02ms, stddev 0.14ms"
          },
          {
            "name": "small/asset_search",
            "value": 30.67,
            "unit": "ms",
            "extra": "min 29.58ms, stddev 0.93ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.64,
            "unit": "ms",
            "extra": "min 1.48ms, stddev 0.11ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 94.23,
            "unit": "ms",
            "extra": "min 93.15ms, stddev 0.82ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 66.35,
            "unit": "ms",
            "extra": "min 64.35ms, stddev 1.07ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1430.45,
            "unit": "ms",
            "extra": "min 1376.36ms, stddev 24.82ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1192.45,
            "unit": "ms",
            "extra": "min 1177.48ms, stddev 119.34ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1018.98,
            "unit": "ms",
            "extra": "min 990.25ms, stddev 15.67ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1016.97,
            "unit": "ms",
            "extra": "min 995.23ms, stddev 12.49ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1110.72,
            "unit": "ms",
            "extra": "min 1083.13ms, stddev 21.62ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1007.25,
            "unit": "ms",
            "extra": "min 997.65ms, stddev 10.77ms"
          },
          {
            "name": "whale/asset_search",
            "value": 31.19,
            "unit": "ms",
            "extra": "min 30.23ms, stddev 0.85ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.83ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.57,
            "unit": "ms",
            "extra": "min 1.4ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2447.81,
            "unit": "ms",
            "extra": "min 2411.93ms, stddev 23.48ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2593.16,
            "unit": "ms",
            "extra": "min 2516.75ms, stddev 80.02ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "a115f4f1ae7f36efd1be4937c2c3a43875427a27",
          "message": "fix: hold async task patches for task lifetime\n\nTwo api tests were failing on the nightlies only: test_async_task_death_traceback\nand test_query_async_task_that_died. Both inject their fault with a mock.patch\nscoped to the HTTP request that spawns the async task, but _query_async returns\nthe task id right after task.start(), so the with block exits while the task\nthread is still starting.\n\nUnder gevent this was safe by construction: the main greenlet blocked on the\nloopback read and handed control to the new greenlet, which ran until its own\nfirst blocking I/O, precisely the patched call. Since api tasks became real OS\nthreads it is a race between the main thread restoring the attribute and the new\nthread reaching the patched call. On an idle machine the task wins, on a\nsaturated nightly it loses and runs unpatched, so no death is ever logged and\nthe binance query hits the live API with the fake key and returns empty balances.\n\nHold the patches open for the whole lifetime of the task by moving the waits and\nthe polling loops inside the with block. test_async_task_death_traceback also\nasserts the task is really dead, since wait() returns silently on timeout and\nwould otherwise fail on the caplog assertion instead.\n\ntest_cancel_async_task gets the same treatment for consistency. It is not\nreproducibly broken today, as the task is cancelled at its first checkpoint\nbefore it reaches the request, but it has the same latent scope bug.",
          "timestamp": "2026-07-26T12:52:07Z",
          "url": "https://github.com/rotki/rotki/commit/a115f4f1ae7f36efd1be4937c2c3a43875427a27"
        },
        "date": 1785129447282,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1703.94,
            "unit": "ms",
            "extra": "min 1695.44ms, stddev 1614.15ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1259.58,
            "unit": "ms",
            "extra": "min 1241.83ms, stddev 384.32ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.15,
            "unit": "ms",
            "extra": "min 5.46ms, stddev 0.44ms"
          },
          {
            "name": "small/asset_search",
            "value": 36.3,
            "unit": "ms",
            "extra": "min 35.72ms, stddev 1.14ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.26,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.19ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.79,
            "unit": "ms",
            "extra": "min 1.63ms, stddev 0.13ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.1,
            "unit": "ms",
            "extra": "min 118.71ms, stddev 2.27ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 83.22,
            "unit": "ms",
            "extra": "min 82.97ms, stddev 0.66ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1697.05,
            "unit": "ms",
            "extra": "min 1694.11ms, stddev 22.86ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1314.21,
            "unit": "ms",
            "extra": "min 1306.87ms, stddev 7.07ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1050.24,
            "unit": "ms",
            "extra": "min 1048.57ms, stddev 6.93ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1052.64,
            "unit": "ms",
            "extra": "min 1048.4ms, stddev 3.76ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1162.59,
            "unit": "ms",
            "extra": "min 1159.85ms, stddev 2.62ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1045.89,
            "unit": "ms",
            "extra": "min 1042.42ms, stddev 3.55ms"
          },
          {
            "name": "whale/asset_search",
            "value": 36.14,
            "unit": "ms",
            "extra": "min 34.64ms, stddev 1.41ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 2.11ms, stddev 0.09ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.71,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2581.58,
            "unit": "ms",
            "extra": "min 2566.4ms, stddev 16.12ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2675.67,
            "unit": "ms",
            "extra": "min 2654.67ms, stddev 12.43ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "b5257f2db520438cf967b79b2212f64ae2be181c",
          "message": "chore(dev): gate vue devtools behind its own flag\n\nENABLE_DEV_TOOLS drove two unrelated things: the vite-plugin-vue-devtools\nplugin here, and Electron opening its Chrome DevTools window in\nelectron/main/window-manager.ts. The Vite plugin breaks Vue SFC hot\nreload, so every .vue edit needs a manual page reload while it is\ninstalled, and there was no way to keep the Electron devtools without\npaying that cost.\n\nGive the plugin its own ENABLE_VUE_DEVTOOLS flag. It stays out of the\nmanaged dev flags, which default to on for instance runs, so the Vue\nDevTools panel is now opt-in.",
          "timestamp": "2026-07-27T17:37:30Z",
          "url": "https://github.com/rotki/rotki/commit/b5257f2db520438cf967b79b2212f64ae2be181c"
        },
        "date": 1785214132587,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1640.75,
            "unit": "ms",
            "extra": "min 1586.41ms, stddev 1680.41ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1221.2,
            "unit": "ms",
            "extra": "min 1220.23ms, stddev 430.01ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.36,
            "unit": "ms",
            "extra": "min 5.29ms, stddev 0.1ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.18,
            "unit": "ms",
            "extra": "min 35.0ms, stddev 0.55ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.68,
            "unit": "ms",
            "extra": "min 1.66ms, stddev 0.05ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 104.12,
            "unit": "ms",
            "extra": "min 102.31ms, stddev 1.52ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 70.11,
            "unit": "ms",
            "extra": "min 69.86ms, stddev 0.21ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1641.99,
            "unit": "ms",
            "extra": "min 1641.39ms, stddev 6.12ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1291.85,
            "unit": "ms",
            "extra": "min 1283.4ms, stddev 18.61ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1133.97,
            "unit": "ms",
            "extra": "min 1130.21ms, stddev 2.57ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1133.59,
            "unit": "ms",
            "extra": "min 1130.74ms, stddev 1.93ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1245.61,
            "unit": "ms",
            "extra": "min 1242.41ms, stddev 3.08ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1124.69,
            "unit": "ms",
            "extra": "min 1123.48ms, stddev 1.41ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.66,
            "unit": "ms",
            "extra": "min 34.98ms, stddev 1.09ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.18,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2716.22,
            "unit": "ms",
            "extra": "min 2707.81ms, stddev 9.98ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2762.03,
            "unit": "ms",
            "extra": "min 2747.7ms, stddev 12.31ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "56ec63ca8a94a6beb5d0bec060f2c25e7846eca5",
          "message": "chore(deps): bump electron to 43, c8 to 12\n\nBoth are majors. electron 43.1.1 is preferred over 43.2.0, which is\nright on the 7 day minimumReleaseAge boundary.\n\nNative modules rebuild cleanly against the new ABI and electron-builder\n26.15.3 packages it without changes. The resulting AppImage was launched\nand loads the frontend.\n\nc8 is only used by the e2e coverage report script.",
          "timestamp": "2026-07-28T17:38:02Z",
          "url": "https://github.com/rotki/rotki/commit/56ec63ca8a94a6beb5d0bec060f2c25e7846eca5"
        },
        "date": 1785300826769,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1799.01,
            "unit": "ms",
            "extra": "min 1747.46ms, stddev 1699.92ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1269.49,
            "unit": "ms",
            "extra": "min 1235.27ms, stddev 402.81ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.87,
            "unit": "ms",
            "extra": "min 5.42ms, stddev 0.23ms"
          },
          {
            "name": "small/asset_search",
            "value": 36.39,
            "unit": "ms",
            "extra": "min 35.51ms, stddev 1.01ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.72,
            "unit": "ms",
            "extra": "min 1.56ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 120.73,
            "unit": "ms",
            "extra": "min 113.97ms, stddev 3.58ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.85,
            "unit": "ms",
            "extra": "min 81.45ms, stddev 0.84ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1690.87,
            "unit": "ms",
            "extra": "min 1633.38ms, stddev 64.05ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1303.18,
            "unit": "ms",
            "extra": "min 1276.83ms, stddev 29.79ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1039.1,
            "unit": "ms",
            "extra": "min 1037.54ms, stddev 4.13ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1040.53,
            "unit": "ms",
            "extra": "min 1031.26ms, stddev 6.49ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1143.78,
            "unit": "ms",
            "extra": "min 1141.58ms, stddev 7.16ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1031.78,
            "unit": "ms",
            "extra": "min 1022.41ms, stddev 6.3ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.09,
            "unit": "ms",
            "extra": "min 33.92ms, stddev 0.68ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.09ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.68,
            "unit": "ms",
            "extra": "min 1.59ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2523.15,
            "unit": "ms",
            "extra": "min 2518.66ms, stddev 10.78ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2629.39,
            "unit": "ms",
            "extra": "min 2614.96ms, stddev 7.76ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "b4aa10d79f4a59e881782bafc9bd81ee3a31a9ba",
          "message": "fix: skip settings suggestions on new accounts\n\nA new account starts with `lastAppliedSettingsVersion` at its `0.0.0`\ndefault, so every recommendation from the current and earlier versions\nwas pending on first login. The account is already created on the\ncurrent defaults, so applying one moved it away from them: since kraken\nwas added to the default current-price oracles, the 1.43 oracle\nsuggestion offered to remove it from an account that had just been\ngiven it.\n\nAccount creation now stamps the running version instead of showing the\ndialog. Restoring a premium backup is excluded: the pulled database\nbelongs to an existing account and its recommendations still apply.\n\nThe stamp is awaited rather than fire-and-forget. Writing a frontend\nsetting rewrites the whole blob from a snapshot of the repo, so the\nprivacy reset that follows in `initialize` could snapshot the pre-stamp\nversion and put it back, bringing the dialog around again on the next\nlogin.",
          "timestamp": "2026-07-29T15:32:52Z",
          "url": "https://github.com/rotki/rotki/commit/b4aa10d79f4a59e881782bafc9bd81ee3a31a9ba"
        },
        "date": 1785386481108,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1693.7,
            "unit": "ms",
            "extra": "min 1689.57ms, stddev 1577.77ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1256.45,
            "unit": "ms",
            "extra": "min 1228.85ms, stddev 370.49ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.64,
            "unit": "ms",
            "extra": "min 5.6ms, stddev 0.18ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.78,
            "unit": "ms",
            "extra": "min 34.49ms, stddev 0.9ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.1ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.73,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.05ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 117.66,
            "unit": "ms",
            "extra": "min 115.95ms, stddev 6.7ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.12,
            "unit": "ms",
            "extra": "min 80.27ms, stddev 0.77ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1689.91,
            "unit": "ms",
            "extra": "min 1688.22ms, stddev 2.8ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1289.74,
            "unit": "ms",
            "extra": "min 1284.89ms, stddev 5.85ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1041.86,
            "unit": "ms",
            "extra": "min 1039.09ms, stddev 5.38ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1042.64,
            "unit": "ms",
            "extra": "min 1040.92ms, stddev 3.34ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1154.4,
            "unit": "ms",
            "extra": "min 1152.71ms, stddev 4.48ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1036.03,
            "unit": "ms",
            "extra": "min 1032.49ms, stddev 2.22ms"
          },
          {
            "name": "whale/asset_search",
            "value": 34.69,
            "unit": "ms",
            "extra": "min 34.63ms, stddev 0.9ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.23,
            "unit": "ms",
            "extra": "min 2.12ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2557.99,
            "unit": "ms",
            "extra": "min 2539.19ms, stddev 12.46ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2640.83,
            "unit": "ms",
            "extra": "min 2635.38ms, stddev 3.81ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "223c359bd6bdbf1e8d2a5c0f8719cda7b740ca43",
          "message": "fix: retry bitcoin txs with unplaceable TxIOs via the next explorer\n\nAddress review findings on the bitcoin transaction saving PR:\n\n- blockchain.info returning a transaction incomplete and without the real\n  index of its TxIOs was skipped, which cached a block height past it as\n  soon as a newer transaction of the same response was kept, so nothing\n  ever queried it again and the explorer fallback never ran. Raise a\n  dedicated UnplaceableTxIOsError that the processing loop does not\n  swallow, so the api loop falls back to blockcypher which returns it\n  whole.\n- Lock the location selector of the bitcoin event form outside the add\n  flow, as the evm form does. The location picks the asset, so leaving it\n  editable let an event of a saved BTC transaction be relabelled as BCH.\n- Give reset_events_for_redecode a bitcoin branch. It deleted the events\n  while leaving the transactions marked as decoded, so nothing would ever\n  produce them again. Scoped by location since both chains share the\n  tables and every transaction id from before the fork.\n- Re-derive the counterparty addresses of a bitcoin event restored from\n  backup. Replacing the event cascades them away and they have no backup\n  table, so a restored event dropped out of the per-address balances and\n  the address filters.\n- Keep the tracked accounts as a set as well as a list. Membership was a\n  list scan run once per TxIO saved and once per address decoded, which a\n  full history redecode of an xpub wallet repeats millions of times.",
          "timestamp": "2026-07-30T19:19:42Z",
          "url": "https://github.com/rotki/rotki/commit/223c359bd6bdbf1e8d2a5c0f8719cda7b740ca43"
        },
        "date": 1785474439125,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1740.75,
            "unit": "ms",
            "extra": "min 1687.64ms, stddev 1577.81ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1238.17,
            "unit": "ms",
            "extra": "min 1227.23ms, stddev 380.16ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.72,
            "unit": "ms",
            "extra": "min 5.69ms, stddev 0.18ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.53,
            "unit": "ms",
            "extra": "min 34.35ms, stddev 0.96ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.3,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.13ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.12ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 118.83,
            "unit": "ms",
            "extra": "min 115.88ms, stddev 3.88ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.96,
            "unit": "ms",
            "extra": "min 79.88ms, stddev 1.06ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1737.89,
            "unit": "ms",
            "extra": "min 1685.42ms, stddev 46.22ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1291.32,
            "unit": "ms",
            "extra": "min 1288.09ms, stddev 29.49ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1044.05,
            "unit": "ms",
            "extra": "min 1040.16ms, stddev 6.83ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1045.87,
            "unit": "ms",
            "extra": "min 1045.05ms, stddev 5.47ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1160.38,
            "unit": "ms",
            "extra": "min 1153.14ms, stddev 3.77ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1044.85,
            "unit": "ms",
            "extra": "min 1034.01ms, stddev 5.0ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.97,
            "unit": "ms",
            "extra": "min 34.09ms, stddev 1.18ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.2,
            "unit": "ms",
            "extra": "min 2.14ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.76,
            "unit": "ms",
            "extra": "min 1.71ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2568.68,
            "unit": "ms",
            "extra": "min 2550.27ms, stddev 25.16ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2651.41,
            "unit": "ms",
            "extra": "min 2626.74ms, stddev 25.59ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "ded17c35fd4e9596a1167f647e6eee123144571e",
          "message": "docs: changelog for the history events filter redesign",
          "timestamp": "2026-07-30T18:27:23Z",
          "url": "https://github.com/rotki/rotki/commit/ded17c35fd4e9596a1167f647e6eee123144571e"
        },
        "date": 1785560324030,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1745.45,
            "unit": "ms",
            "extra": "min 1689.32ms, stddev 1630.81ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1231.11,
            "unit": "ms",
            "extra": "min 1224.27ms, stddev 398.93ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.33,
            "unit": "ms",
            "extra": "min 5.18ms, stddev 0.16ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.93,
            "unit": "ms",
            "extra": "min 35.47ms, stddev 0.28ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.69,
            "unit": "ms",
            "extra": "min 1.66ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 105.29,
            "unit": "ms",
            "extra": "min 103.76ms, stddev 1.1ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 71.51,
            "unit": "ms",
            "extra": "min 70.44ms, stddev 0.84ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1690.2,
            "unit": "ms",
            "extra": "min 1687.45ms, stddev 2.67ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1291.2,
            "unit": "ms",
            "extra": "min 1286.23ms, stddev 9.73ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1137.29,
            "unit": "ms",
            "extra": "min 1133.9ms, stddev 1.79ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1139.22,
            "unit": "ms",
            "extra": "min 1137.91ms, stddev 1.89ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1249.95,
            "unit": "ms",
            "extra": "min 1245.69ms, stddev 2.07ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1128.73,
            "unit": "ms",
            "extra": "min 1126.83ms, stddev 2.0ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.87,
            "unit": "ms",
            "extra": "min 35.74ms, stddev 0.78ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.71,
            "unit": "ms",
            "extra": "min 1.56ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2731.1,
            "unit": "ms",
            "extra": "min 2715.67ms, stddev 12.83ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2786.96,
            "unit": "ms",
            "extra": "min 2766.06ms, stddev 13.13ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "c192c9eee8bf4c505360fb817676063a37d91e03",
          "message": "fix(e2e): key the core cache on bundled data\n\nThe spec bundles global.db, nodes.json and the populate_*.sql files\ninto the frozen core. None are .py, so a data-only change kept the key\nunchanged and restored a stale core - the suite would then pass against\nthe old data without failing.",
          "timestamp": "2026-08-01T20:36:04Z",
          "url": "https://github.com/rotki/rotki/commit/c192c9eee8bf4c505360fb817676063a37d91e03"
        },
        "date": 1785646853159,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1796.97,
            "unit": "ms",
            "extra": "min 1744.7ms, stddev 1608.82ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1254.04,
            "unit": "ms",
            "extra": "min 1233.8ms, stddev 385.15ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.86,
            "unit": "ms",
            "extra": "min 5.66ms, stddev 0.32ms"
          },
          {
            "name": "small/asset_search",
            "value": 37.15,
            "unit": "ms",
            "extra": "min 35.58ms, stddev 0.92ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.41,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.77,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.87,
            "unit": "ms",
            "extra": "min 118.9ms, stddev 1.56ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 83.17,
            "unit": "ms",
            "extra": "min 82.45ms, stddev 1.5ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1747.03,
            "unit": "ms",
            "extra": "min 1741.15ms, stddev 25.98ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1313.46,
            "unit": "ms",
            "extra": "min 1305.24ms, stddev 10.66ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1045.61,
            "unit": "ms",
            "extra": "min 1044.82ms, stddev 2.87ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1048.29,
            "unit": "ms",
            "extra": "min 1045.94ms, stddev 3.05ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1158.81,
            "unit": "ms",
            "extra": "min 1155.42ms, stddev 4.54ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1042.16,
            "unit": "ms",
            "extra": "min 1038.33ms, stddev 2.72ms"
          },
          {
            "name": "whale/asset_search",
            "value": 37.18,
            "unit": "ms",
            "extra": "min 36.07ms, stddev 0.62ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.34ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.82,
            "unit": "ms",
            "extra": "min 1.74ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2579.02,
            "unit": "ms",
            "extra": "min 2559.37ms, stddev 10.57ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2694.36,
            "unit": "ms",
            "extra": "min 2671.03ms, stddev 15.85ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "71d5d7b7a30fcc1d55181c937f1ea65e1b227572",
          "message": "chore: upgrade ruff to 0.16.0 and enable S324, TID252, E402\n\nBump ruff from 0.15.22 to 0.16.0, the newest version past the repo's\none week uv exclude-newer quarantine. The upgrade needed no rule\nchanges on its own: the expanded default rule set does not apply since\nwe select explicitly, and the twelve newly stabilized rules were\nalready running under preview.\n\nWhile at it, enable three rules that were globally ignored:\n\n- S324: the two md5 uses are non adversarial (an http etag and a local\n  file fingerprint) so they now pass usedforsecurity=False, which both\n  documents the intent and satisfies the rule. Digests are unchanged.\n- TID252: rewrite the six parent relative imports to absolute ones.\n  Sibling '.constants' imports stay as they are. This matters most in\n  the decoder tree, where '..constants' and '.constants' are different\n  modules that read almost identically.\n- E402: eth2.py had a constant sitting in the middle of its import\n  block, which is now moved below them. The two deliberate cases, test\n  setup that configures logging before importing fixtures and the\n  bench launcher that patches requests before importing the app, get\n  per file ignores with the reason attached.\n\nRUF069 stays ignored: it still misfires on our FVal Decimal wrapper\nand the upstream issue is open.",
          "timestamp": "2026-08-02T18:59:32Z",
          "url": "https://github.com/rotki/rotki/commit/71d5d7b7a30fcc1d55181c937f1ea65e1b227572"
        },
        "date": 1785733801008,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1748.58,
            "unit": "ms",
            "extra": "min 1743.16ms, stddev 1574.62ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1245.37,
            "unit": "ms",
            "extra": "min 1237.17ms, stddev 376.33ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.67,
            "unit": "ms",
            "extra": "min 5.57ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 36.32,
            "unit": "ms",
            "extra": "min 35.43ms, stddev 2.23ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.2,
            "unit": "ms",
            "extra": "min 2.11ms, stddev 0.29ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.68ms, stddev 0.15ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.55,
            "unit": "ms",
            "extra": "min 119.45ms, stddev 7.83ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 82.59,
            "unit": "ms",
            "extra": "min 82.26ms, stddev 0.69ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1743.5,
            "unit": "ms",
            "extra": "min 1741.37ms, stddev 22.55ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1319.07,
            "unit": "ms",
            "extra": "min 1311.21ms, stddev 6.45ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1057.79,
            "unit": "ms",
            "extra": "min 1049.29ms, stddev 5.28ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1058.44,
            "unit": "ms",
            "extra": "min 1050.58ms, stddev 4.73ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1170.93,
            "unit": "ms",
            "extra": "min 1168.45ms, stddev 2.03ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1050.04,
            "unit": "ms",
            "extra": "min 1048.71ms, stddev 3.02ms"
          },
          {
            "name": "whale/asset_search",
            "value": 36.99,
            "unit": "ms",
            "extra": "min 36.15ms, stddev 0.77ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.21,
            "unit": "ms",
            "extra": "min 2.12ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.66ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2599.47,
            "unit": "ms",
            "extra": "min 2590.55ms, stddev 5.83ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2699.5,
            "unit": "ms",
            "extra": "min 2679.92ms, stddev 14.44ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yabir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "86f98275d7b1e8cc1aa5fd0ecb562ca6c247d921",
          "message": "Restart MCP after logout",
          "timestamp": "2026-08-03T14:46:58Z",
          "url": "https://github.com/rotki/rotki/commit/86f98275d7b1e8cc1aa5fd0ecb562ca6c247d921"
        },
        "date": 1785818913964,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1690.66,
            "unit": "ms",
            "extra": "min 1683.56ms, stddev 1534.81ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1220.29,
            "unit": "ms",
            "extra": "min 1205.04ms, stddev 375.79ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.74,
            "unit": "ms",
            "extra": "min 5.47ms, stddev 0.17ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.8,
            "unit": "ms",
            "extra": "min 33.88ms, stddev 0.81ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 2.1ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.76,
            "unit": "ms",
            "extra": "min 1.65ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 114.29,
            "unit": "ms",
            "extra": "min 112.57ms, stddev 1.63ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 78.74,
            "unit": "ms",
            "extra": "min 78.15ms, stddev 1.53ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1683.61,
            "unit": "ms",
            "extra": "min 1632.18ms, stddev 29.88ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1275.74,
            "unit": "ms",
            "extra": "min 1269.62ms, stddev 6.66ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1030.52,
            "unit": "ms",
            "extra": "min 1028.98ms, stddev 5.35ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1038.87,
            "unit": "ms",
            "extra": "min 1030.72ms, stddev 6.58ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1141.3,
            "unit": "ms",
            "extra": "min 1138.8ms, stddev 2.59ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1027.11,
            "unit": "ms",
            "extra": "min 1024.6ms, stddev 7.56ms"
          },
          {
            "name": "whale/asset_search",
            "value": 34.63,
            "unit": "ms",
            "extra": "min 33.92ms, stddev 0.38ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.2,
            "unit": "ms",
            "extra": "min 2.1ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.7,
            "unit": "ms",
            "extra": "min 1.63ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2524.55,
            "unit": "ms",
            "extra": "min 2517.58ms, stddev 3.27ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2583.99,
            "unit": "ms",
            "extra": "min 2569.62ms, stddev 10.17ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ffacf466b31708c5ab531628d97b357aa3774708",
          "message": "Merge pull request #12759 from kelsos/feat/starling-public-health\n\nServe a public /health endpoint on the starling proxy",
          "timestamp": "2026-08-04T15:32:38Z",
          "url": "https://github.com/rotki/rotki/commit/ffacf466b31708c5ab531628d97b357aa3774708"
        },
        "date": 1785905356594,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1632.66,
            "unit": "ms",
            "extra": "min 1630.04ms, stddev 1620.43ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1206.79,
            "unit": "ms",
            "extra": "min 1195.54ms, stddev 393.44ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.25,
            "unit": "ms",
            "extra": "min 5.19ms, stddev 0.06ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.48,
            "unit": "ms",
            "extra": "min 34.2ms, stddev 0.19ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.66,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 102.13,
            "unit": "ms",
            "extra": "min 99.81ms, stddev 1.45ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 67.96,
            "unit": "ms",
            "extra": "min 67.46ms, stddev 0.52ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1630.67,
            "unit": "ms",
            "extra": "min 1579.14ms, stddev 25.88ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1273.05,
            "unit": "ms",
            "extra": "min 1265.76ms, stddev 4.19ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1120.23,
            "unit": "ms",
            "extra": "min 1116.08ms, stddev 2.13ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1119.25,
            "unit": "ms",
            "extra": "min 1117.62ms, stddev 1.11ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1232.49,
            "unit": "ms",
            "extra": "min 1230.16ms, stddev 1.84ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1110.77,
            "unit": "ms",
            "extra": "min 1108.52ms, stddev 3.85ms"
          },
          {
            "name": "whale/asset_search",
            "value": 34.6,
            "unit": "ms",
            "extra": "min 34.54ms, stddev 0.25ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.96ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.53ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2678.7,
            "unit": "ms",
            "extra": "min 2676.8ms, stddev 7.07ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2692.36,
            "unit": "ms",
            "extra": "min 2686.02ms, stddev 4.96ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "c843a513a9f1dce6d2345c2203a2823cce14736b",
          "message": "test(e2e): address history rows by event id\n\nReading a row and then re-querying nth(0) to delete it deleted a different\nswap: the list sorts timestamp DESC and re-renders under the test, so the index\nno longer names the row that was read. Rows carry the id of the event they\nstand for, and the spec addresses them by it throughout.\n\nThe id is on both the collapsed row and the collapse header, so a swap that\nmerely expands still matches and only a real deletion clears it.",
          "timestamp": "2026-08-05T17:41:18Z",
          "url": "https://github.com/rotki/rotki/commit/c843a513a9f1dce6d2345c2203a2823cce14736b"
        },
        "date": 1785991808438,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1642.93,
            "unit": "ms",
            "extra": "min 1635.57ms, stddev 1633.92ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1231.11,
            "unit": "ms",
            "extra": "min 1206.95ms, stddev 391.11ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.36,
            "unit": "ms",
            "extra": "min 5.24ms, stddev 0.06ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.91,
            "unit": "ms",
            "extra": "min 35.35ms, stddev 0.41ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.79,
            "unit": "ms",
            "extra": "min 1.7ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 103.12,
            "unit": "ms",
            "extra": "min 102.08ms, stddev 1.32ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 69.85,
            "unit": "ms",
            "extra": "min 69.33ms, stddev 0.34ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1641.04,
            "unit": "ms",
            "extra": "min 1634.03ms, stddev 46.65ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1286.38,
            "unit": "ms",
            "extra": "min 1278.77ms, stddev 16.2ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1134.98,
            "unit": "ms",
            "extra": "min 1126.89ms, stddev 4.02ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1137.27,
            "unit": "ms",
            "extra": "min 1128.54ms, stddev 6.57ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1255.22,
            "unit": "ms",
            "extra": "min 1241.66ms, stddev 6.99ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1132.42,
            "unit": "ms",
            "extra": "min 1117.87ms, stddev 14.4ms"
          },
          {
            "name": "whale/asset_search",
            "value": 37.04,
            "unit": "ms",
            "extra": "min 35.62ms, stddev 1.08ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.09ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.79,
            "unit": "ms",
            "extra": "min 1.68ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2733.09,
            "unit": "ms",
            "extra": "min 2718.25ms, stddev 14.64ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2805.85,
            "unit": "ms",
            "extra": "min 2756.16ms, stddev 24.45ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "98069d05fd7ac26405014dfea13e84eb30999fc2",
          "message": "Merge pull request #12737 from LefterisJP/indexer_fallback\n\nIndexer fallback fix",
          "timestamp": "2026-08-06T16:19:33Z",
          "url": "https://github.com/rotki/rotki/commit/98069d05fd7ac26405014dfea13e84eb30999fc2"
        },
        "date": 1786076179873,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1482.63,
            "unit": "ms",
            "extra": "min 1480.21ms, stddev 1638.56ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1135.84,
            "unit": "ms",
            "extra": "min 1121.9ms, stddev 331.71ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.22,
            "unit": "ms",
            "extra": "min 5.11ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 31.34,
            "unit": "ms",
            "extra": "min 31.13ms, stddev 0.24ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.15ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.64,
            "unit": "ms",
            "extra": "min 1.57ms, stddev 0.11ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 92.3,
            "unit": "ms",
            "extra": "min 91.8ms, stddev 6.82ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 63.93,
            "unit": "ms",
            "extra": "min 61.34ms, stddev 1.42ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1481.2,
            "unit": "ms",
            "extra": "min 1428.8ms, stddev 28.26ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1179.92,
            "unit": "ms",
            "extra": "min 1172.74ms, stddev 4.36ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1025.26,
            "unit": "ms",
            "extra": "min 1022.81ms, stddev 2.18ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1022.82,
            "unit": "ms",
            "extra": "min 1020.36ms, stddev 3.24ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1129.31,
            "unit": "ms",
            "extra": "min 1124.4ms, stddev 5.6ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1017.09,
            "unit": "ms",
            "extra": "min 1012.35ms, stddev 4.92ms"
          },
          {
            "name": "whale/asset_search",
            "value": 31.58,
            "unit": "ms",
            "extra": "min 31.16ms, stddev 0.3ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.98,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.13ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.64,
            "unit": "ms",
            "extra": "min 1.61ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2459.96,
            "unit": "ms",
            "extra": "min 2453.53ms, stddev 8.34ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2546.41,
            "unit": "ms",
            "extra": "min 2534.07ms, stddev 15.75ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d192e77b68d459bc101f066322b963f6b593206b",
          "message": "Merge pull request #12809 from yabirgb/across-prices\n\nAdd logic to ensure across LP token prices",
          "timestamp": "2026-08-07T20:41:34Z",
          "url": "https://github.com/rotki/rotki/commit/d192e77b68d459bc101f066322b963f6b593206b"
        },
        "date": 1786158876904,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1274.84,
            "unit": "ms",
            "extra": "min 1272.4ms, stddev 1452.36ms"
          },
          {
            "name": "small/user_unlock",
            "value": 998.62,
            "unit": "ms",
            "extra": "min 967.37ms, stddev 301.84ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.33,
            "unit": "ms",
            "extra": "min 4.26ms, stddev 0.18ms"
          },
          {
            "name": "small/asset_search",
            "value": 26.89,
            "unit": "ms",
            "extra": "min 26.76ms, stddev 0.49ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.8,
            "unit": "ms",
            "extra": "min 1.66ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.51ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 79.86,
            "unit": "ms",
            "extra": "min 78.15ms, stddev 1.43ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 55.18,
            "unit": "ms",
            "extra": "min 52.76ms, stddev 1.54ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1273.58,
            "unit": "ms",
            "extra": "min 1270.8ms, stddev 28.06ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1035.47,
            "unit": "ms",
            "extra": "min 1017.23ms, stddev 53.06ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 884.8,
            "unit": "ms",
            "extra": "min 878.68ms, stddev 3.54ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 880.2,
            "unit": "ms",
            "extra": "min 878.42ms, stddev 1.63ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 972.32,
            "unit": "ms",
            "extra": "min 965.92ms, stddev 4.66ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 871.44,
            "unit": "ms",
            "extra": "min 868.43ms, stddev 2.64ms"
          },
          {
            "name": "whale/asset_search",
            "value": 26.99,
            "unit": "ms",
            "extra": "min 26.74ms, stddev 0.52ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.8,
            "unit": "ms",
            "extra": "min 1.71ms, stddev 0.17ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.54,
            "unit": "ms",
            "extra": "min 1.43ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2118.14,
            "unit": "ms",
            "extra": "min 2113.33ms, stddev 7.33ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2276.73,
            "unit": "ms",
            "extra": "min 2221.46ms, stddev 36.37ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "dc2c9bfdcbac9f02963de9838b986b78ae519ef4",
          "message": "fix(accounts): bound a read that never starts\n\n`release()` was documented as the guarantee that a waiter cannot outlive the load,\nand it is not: its caller sits behind `allSettled([fetchCached(), fetchNetValue()])`,\nand allSettled cannot settle if fetchCached never settles. A poisoned\n`prices:exchange-rates` id did exactly that, and the history sync waited forever.\n\nThe bound covers the arm→track window only, which is the one state that can hang\nwith nothing to settle it. Once a read is in flight the wait stays open: that promise\nsettles on rejection too and its requests carry their own timeouts, so expiring\nmid-read would release waiters into a half-filled store — the bug this prevents.",
          "timestamp": "2026-08-08T11:36:22Z",
          "url": "https://github.com/rotki/rotki/commit/dc2c9bfdcbac9f02963de9838b986b78ae519ef4"
        },
        "date": 1786245731106,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1749.02,
            "unit": "ms",
            "extra": "min 1739.69ms, stddev 1591.34ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1252.36,
            "unit": "ms",
            "extra": "min 1227.91ms, stddev 378.12ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.71,
            "unit": "ms",
            "extra": "min 5.49ms, stddev 0.21ms"
          },
          {
            "name": "small/asset_search",
            "value": 36.38,
            "unit": "ms",
            "extra": "min 35.12ms, stddev 1.11ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.18,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.81,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 120.43,
            "unit": "ms",
            "extra": "min 119.25ms, stddev 9.71ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 82.61,
            "unit": "ms",
            "extra": "min 81.4ms, stddev 0.78ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1741.12,
            "unit": "ms",
            "extra": "min 1739.79ms, stddev 1.92ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1317.35,
            "unit": "ms",
            "extra": "min 1312.64ms, stddev 6.95ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1054.69,
            "unit": "ms",
            "extra": "min 1048.74ms, stddev 2.76ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1054.47,
            "unit": "ms",
            "extra": "min 1051.51ms, stddev 2.74ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1165.71,
            "unit": "ms",
            "extra": "min 1159.32ms, stddev 4.27ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1045.52,
            "unit": "ms",
            "extra": "min 1040.13ms, stddev 3.47ms"
          },
          {
            "name": "whale/asset_search",
            "value": 36.29,
            "unit": "ms",
            "extra": "min 34.89ms, stddev 1.4ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.29,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.93,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.14ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2583.88,
            "unit": "ms",
            "extra": "min 2580.84ms, stddev 4.11ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2673.85,
            "unit": "ms",
            "extra": "min 2665.92ms, stddev 11.52ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "8cfedb09a2c3052b78a8d7b3eb2e97f3a05d0895",
          "message": "fix(balances): stop a failed run reading as a settled, empty portfolio\n\neverCompleted for a kind must mean we have data, not that a run happened. The run\numbrella settles COMPLETE whenever its children settle, allSettled on purpose because a\nfailure belongs to the subject that failed, so sharing its children's kind wrote a\nsuccess to the completion ledger even when every chain FAILED. Backend unreachable at\nlogin then read as a settled, empty portfolio. ActivitySpec gains container, opt-in per\numbrella: HISTORY_SYNC's umbrella IS the subject for its kind and its entry is\nload-bearing.\n\ndetect is now part of the chain job's identity. submitTask dedups by id, so a login\nsweep landing while any plain background refresh was in flight joined it and never\ndetected, with no row, no log and no error, while withDetection still recorded the\nsweep, suppressing the next login's too.\n\nHydration's reset now bumps a generation. Clearing the map was not enough: an abandoned\nread still ran its own teardown later, deleting the next session's inflight entry and\nclearing its hydrating flag mid-load.\n\nbalances-cached is dropped from STATIC_LANES. It had no constant, no cap and no producer\nonce the cached read stopped being an activity.",
          "timestamp": "2026-08-09T20:57:14Z",
          "url": "https://github.com/rotki/rotki/commit/8cfedb09a2c3052b78a8d7b3eb2e97f3a05d0895"
        },
        "date": 1786332769573,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1593.79,
            "unit": "ms",
            "extra": "min 1537.82ms, stddev 1500.17ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1440.86,
            "unit": "ms",
            "extra": "min 1253.22ms, stddev 308.56ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.9,
            "unit": "ms",
            "extra": "min 5.27ms, stddev 0.33ms"
          },
          {
            "name": "small/asset_search",
            "value": 33.69,
            "unit": "ms",
            "extra": "min 32.73ms, stddev 0.6ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 1.83ms, stddev 0.17ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.75,
            "unit": "ms",
            "extra": "min 1.64ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 103.14,
            "unit": "ms",
            "extra": "min 101.4ms, stddev 0.91ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 69.41,
            "unit": "ms",
            "extra": "min 68.14ms, stddev 32.78ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1691.75,
            "unit": "ms",
            "extra": "min 1542.16ms, stddev 109.52ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1254.05,
            "unit": "ms",
            "extra": "min 1225.58ms, stddev 426.97ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1061.43,
            "unit": "ms",
            "extra": "min 1058.4ms, stddev 2.4ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1062.92,
            "unit": "ms",
            "extra": "min 1058.4ms, stddev 3.01ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1172.22,
            "unit": "ms",
            "extra": "min 1167.38ms, stddev 4.19ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1054.45,
            "unit": "ms",
            "extra": "min 1050.21ms, stddev 4.66ms"
          },
          {
            "name": "whale/asset_search",
            "value": 34.13,
            "unit": "ms",
            "extra": "min 33.57ms, stddev 0.31ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 2.01ms, stddev 0.13ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.82,
            "unit": "ms",
            "extra": "min 1.74ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2545.4,
            "unit": "ms",
            "extra": "min 2542.47ms, stddev 8.03ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 3242.15,
            "unit": "ms",
            "extra": "min 2702.95ms, stddev 288.44ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "b4f7bdabfc2d5b2aa8a26dd062093fdaf93b37b7",
          "message": "feat(assets): filter asset locations from the pill bar\n\nThe per-asset locations table filtered through three selectors of its own\nabove the table: a location picker, an account picker and a tag picker.\nThey are now fields on the pill bar, like every other table, and the last\nuser of TagFilter.vue goes with them.\n\nPicking a location also used to compare the row's location through\ngetChainName with the picked one through toSentenceCase. The two disagree\non any id that is more than one word: polygon_pos reads as Polygon PoS on\none side and Polygon_pos on the other, so picking such a location matched\nnothing and left the table empty under an unchanged filter. Both sides are\nthe raw id the row already carries, so they are now compared as they are.\nThe test that covered this only used single-word ids, where the two\nformatters happen to agree; it now uses one of each.",
          "timestamp": "2026-08-10T20:37:11Z",
          "url": "https://github.com/rotki/rotki/commit/b4f7bdabfc2d5b2aa8a26dd062093fdaf93b37b7"
        },
        "date": 1786418738597,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1742.4,
            "unit": "ms",
            "extra": "min 1692.23ms, stddev 1654.81ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1241.66,
            "unit": "ms",
            "extra": "min 1241.47ms, stddev 404.26ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.63,
            "unit": "ms",
            "extra": "min 5.32ms, stddev 0.15ms"
          },
          {
            "name": "small/asset_search",
            "value": 37.85,
            "unit": "ms",
            "extra": "min 36.86ms, stddev 0.82ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 2.08ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.81,
            "unit": "ms",
            "extra": "min 1.77ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 106.88,
            "unit": "ms",
            "extra": "min 104.62ms, stddev 2.69ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 71.57,
            "unit": "ms",
            "extra": "min 70.97ms, stddev 0.8ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1691.19,
            "unit": "ms",
            "extra": "min 1689.25ms, stddev 21.89ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1299.55,
            "unit": "ms",
            "extra": "min 1295.35ms, stddev 14.65ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1137.07,
            "unit": "ms",
            "extra": "min 1130.25ms, stddev 4.44ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1138.99,
            "unit": "ms",
            "extra": "min 1133.52ms, stddev 3.29ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1250.32,
            "unit": "ms",
            "extra": "min 1248.84ms, stddev 1.46ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1129.89,
            "unit": "ms",
            "extra": "min 1122.05ms, stddev 3.53ms"
          },
          {
            "name": "whale/asset_search",
            "value": 39.04,
            "unit": "ms",
            "extra": "min 37.32ms, stddev 0.96ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.98ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.81,
            "unit": "ms",
            "extra": "min 1.69ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2730.48,
            "unit": "ms",
            "extra": "min 2718.05ms, stddev 22.2ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2802.73,
            "unit": "ms",
            "extra": "min 2774.38ms, stddev 22.05ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "70e394bcf38cc49bf90a9afa259528be4d851abd",
          "message": "chore(deps): update @rotki/ui-library to 2.23.4\n\nTwo releases in one step, since the app was still on 2.23.2.\n\n2.23.3 carries the persistent-menu escape fix (#567), the icon registration\nwarning fix (#568) and the category picker's selection overlay fix (#559).\n2.23.4 adds a track behind the circular progress arc with a label that scales\nwith its size, the menu select's clear button no longer overlapping the\nchevron, and a consumer class now beating the variant class on both\nRuiNavigationDrawer and RuiIcon.\n\nDrop the `mr-16` that held the direction badge clear of the category picker's\nchevron: #559 shipped, so the selection layer no longer overflows the field.\n\nTwo visible knock-on effects from the class-merge fixes, both of them the\nmarkup finally doing what it already asked for:\n- `HistoryRedecodeSelection`'s chevron carries `size-4`, which until now lost\n  to the icon's own box and rendered at the button's icon size.\n- `PinnedSidebar` can drop the `!` from `!z-[6]` whenever convenient; the\n  important flag still works, so nothing is urgent.",
          "timestamp": "2026-08-11T16:09:38Z",
          "url": "https://github.com/rotki/rotki/commit/70e394bcf38cc49bf90a9afa259528be4d851abd"
        },
        "date": 1786506239821,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1584.86,
            "unit": "ms",
            "extra": "min 1431.51ms, stddev 1828.09ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1386.04,
            "unit": "ms",
            "extra": "min 1322.04ms, stddev 380.21ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.25,
            "unit": "ms",
            "extra": "min 4.83ms, stddev 0.39ms"
          },
          {
            "name": "small/asset_search",
            "value": 32.77,
            "unit": "ms",
            "extra": "min 31.85ms, stddev 0.79ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.77,
            "unit": "ms",
            "extra": "min 1.56ms, stddev 0.12ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 98.72,
            "unit": "ms",
            "extra": "min 91.51ms, stddev 24.99ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.18,
            "unit": "ms",
            "extra": "min 61.5ms, stddev 55.72ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1483.4,
            "unit": "ms",
            "extra": "min 1427.43ms, stddev 172.29ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1233,
            "unit": "ms",
            "extra": "min 1186.35ms, stddev 204.61ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1013.04,
            "unit": "ms",
            "extra": "min 981.91ms, stddev 15.18ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 999.23,
            "unit": "ms",
            "extra": "min 992.05ms, stddev 8.05ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1103.4,
            "unit": "ms",
            "extra": "min 1069.7ms, stddev 16.46ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 989.81,
            "unit": "ms",
            "extra": "min 973.3ms, stddev 8.95ms"
          },
          {
            "name": "whale/asset_search",
            "value": 31.13,
            "unit": "ms",
            "extra": "min 30.84ms, stddev 0.26ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.81ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.68,
            "unit": "ms",
            "extra": "min 1.56ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2397.67,
            "unit": "ms",
            "extra": "min 2388.11ms, stddev 19.6ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2838.6,
            "unit": "ms",
            "extra": "min 2647.26ms, stddev 125.68ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "91060aad11a69c156d7bdae6df3b03700faed3c4",
          "message": "refactor(frontend): validate the snapshot edit forms with zod\n\nMoves the three snapshot edit forms off vuelidate and onto the useForm\ncore, with the rules in a pure snapshot-forms module. The per-field\nwritable computeds go with them: useForm owns one reactive state the\ntemplates bind into, so useRefPropVModel and useFormStateWatcher are\ndeleted rather than carried across.\n\nThe gate is unchanged. EditBalancesSnapshotForm still validates only the\ncategory and the location, and the price sub-form still exposes no\nvalidate(), so its messages stay decorative.\n\nTwo behaviour notes:\n\n- stateUpdated now tracks form.dirty. A plain dirty check covers the\n  whole entry, and the price fetch rewrites the value on mount, which\n  armed the dialog's unsaved-changes prompt before the user touched\n  anything. transientKeys narrows it back to the fields each form gates.\n- Messages appear on blur rather than on the first keystroke, matching\n  $autoDirty's replacement across the migrated forms.",
          "timestamp": "2026-08-12T22:29:07Z",
          "url": "https://github.com/rotki/rotki/commit/91060aad11a69c156d7bdae6df3b03700faed3c4"
        },
        "date": 1786592823541,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1739.48,
            "unit": "ms",
            "extra": "min 1688.99ms, stddev 1601.56ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1249.16,
            "unit": "ms",
            "extra": "min 1234.18ms, stddev 382.47ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.67,
            "unit": "ms",
            "extra": "min 5.51ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.73,
            "unit": "ms",
            "extra": "min 35.48ms, stddev 0.63ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.25,
            "unit": "ms",
            "extra": "min 2.14ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.92,
            "unit": "ms",
            "extra": "min 1.83ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 117.71,
            "unit": "ms",
            "extra": "min 116.47ms, stddev 1.31ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.98,
            "unit": "ms",
            "extra": "min 80.35ms, stddev 0.76ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1740.26,
            "unit": "ms",
            "extra": "min 1685.7ms, stddev 29.15ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1310.32,
            "unit": "ms",
            "extra": "min 1307.94ms, stddev 3.5ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1045.51,
            "unit": "ms",
            "extra": "min 1043.28ms, stddev 3.71ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1045.67,
            "unit": "ms",
            "extra": "min 1043.89ms, stddev 1.17ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1154.83,
            "unit": "ms",
            "extra": "min 1153.88ms, stddev 1.53ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1039.85,
            "unit": "ms",
            "extra": "min 1034.83ms, stddev 2.98ms"
          },
          {
            "name": "whale/asset_search",
            "value": 36.99,
            "unit": "ms",
            "extra": "min 35.56ms, stddev 0.74ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.21,
            "unit": "ms",
            "extra": "min 2.1ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2566.27,
            "unit": "ms",
            "extra": "min 2560.25ms, stddev 5.38ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2645.46,
            "unit": "ms",
            "extra": "min 2633.87ms, stddev 10.5ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "f903db4176fff35b7611408f992e5482f268e752",
          "message": "refactor(frontend): take the device server errors from the core\n\n`useModelForm` grew a `serverErrors` option, so the hand-rolled mirror goes. The core's watch is\ndeep, which the local one was not, so errors mutated in place rather than reassigned now render.\n\nBoth model forms also gain the round trip they had no coverage for: an edit reaching the model the\ndialog above holds, and a change made outside the form reaching the field. Each spec mounts a\nparent holding a real ref, since the shared `mountModelForm` fits neither form: it is typed for an\nobject payload, while the device name is a bare string bridged through a writable computed, and it\nbinds a `stateUpdated` prop the range selector does not declare.",
          "timestamp": "2026-08-13T20:19:05Z",
          "url": "https://github.com/rotki/rotki/commit/f903db4176fff35b7611408f992e5482f268e752"
        },
        "date": 1786679074533,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1692.07,
            "unit": "ms",
            "extra": "min 1638.13ms, stddev 1666.89ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1270.92,
            "unit": "ms",
            "extra": "min 1249.16ms, stddev 400.1ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.47,
            "unit": "ms",
            "extra": "min 5.29ms, stddev 0.14ms"
          },
          {
            "name": "small/asset_search",
            "value": 36.44,
            "unit": "ms",
            "extra": "min 35.87ms, stddev 0.4ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.98ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.11ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 105.97,
            "unit": "ms",
            "extra": "min 105.27ms, stddev 0.44ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 70.36,
            "unit": "ms",
            "extra": "min 69.75ms, stddev 0.57ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1686.26,
            "unit": "ms",
            "extra": "min 1640.6ms, stddev 20.44ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1324.02,
            "unit": "ms",
            "extra": "min 1316.49ms, stddev 8.58ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1131.1,
            "unit": "ms",
            "extra": "min 1123.61ms, stddev 5.3ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1134.33,
            "unit": "ms",
            "extra": "min 1125.27ms, stddev 4.93ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1247.66,
            "unit": "ms",
            "extra": "min 1237.87ms, stddev 4.67ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1124.3,
            "unit": "ms",
            "extra": "min 1115.81ms, stddev 5.84ms"
          },
          {
            "name": "whale/asset_search",
            "value": 36.22,
            "unit": "ms",
            "extra": "min 35.89ms, stddev 0.26ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.21ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.86,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2681.72,
            "unit": "ms",
            "extra": "min 2679.4ms, stddev 7.1ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2770.27,
            "unit": "ms",
            "extra": "min 2744.27ms, stddev 14.77ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "610b6411579f026de0cec1da155a18e461f527ff",
          "message": "fix(dev): honour the instance data directory in electron\n\n`pnpm dev --instance` hands the electron child five instance variables\n(scripts/dev/services.ts). Four of them, the ports, are read in\napplication.ts. ROTKI_INSTANCE_DATA_DIR was read nowhere: it appeared\nexactly once in the tree, on the line that writes it.\n\nSo an instance isolated its ports and then opened the shared data\ndirectory anyway. It took that directory's lock, which meant an instance\ncould not run beside another rotki at all — it exited with code 3,\n\"data directory is already in use\" — and the ~5 GB the instance had just\nseeded went unused.\n\nloadConfig now applies the variable after the config file, so the\ninstance wins: an instance exists precisely so as not to touch the\nshared data. That meant dropping the early return for a missing config\nfile, which is the common case and would have skipped the override.\n\nAn empty value is ignored rather than treated as a directory, so an\nunset instance cannot blank out a configured data-dir.",
          "timestamp": "2026-08-14T14:47:17Z",
          "url": "https://github.com/rotki/rotki/commit/610b6411579f026de0cec1da155a18e461f527ff"
        },
        "date": 1786761539143,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1796.58,
            "unit": "ms",
            "extra": "min 1742.06ms, stddev 1637.76ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1306.29,
            "unit": "ms",
            "extra": "min 1275.59ms, stddev 386.37ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.01,
            "unit": "ms",
            "extra": "min 5.63ms, stddev 0.37ms"
          },
          {
            "name": "small/asset_search",
            "value": 38.29,
            "unit": "ms",
            "extra": "min 37.32ms, stddev 1.12ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.3,
            "unit": "ms",
            "extra": "min 2.14ms, stddev 0.31ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.81ms, stddev 0.19ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 122.24,
            "unit": "ms",
            "extra": "min 120.43ms, stddev 9.02ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 82.73,
            "unit": "ms",
            "extra": "min 82.3ms, stddev 20.15ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1739.47,
            "unit": "ms",
            "extra": "min 1686.3ms, stddev 47.03ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1328.65,
            "unit": "ms",
            "extra": "min 1313.54ms, stddev 15.0ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1050.1,
            "unit": "ms",
            "extra": "min 1043.86ms, stddev 7.2ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1049.49,
            "unit": "ms",
            "extra": "min 1044.48ms, stddev 2.81ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1158.17,
            "unit": "ms",
            "extra": "min 1150.32ms, stddev 7.0ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1040.24,
            "unit": "ms",
            "extra": "min 1034.85ms, stddev 6.03ms"
          },
          {
            "name": "whale/asset_search",
            "value": 36.02,
            "unit": "ms",
            "extra": "min 35.39ms, stddev 0.88ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.16,
            "unit": "ms",
            "extra": "min 2.12ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.77ms, stddev 0.11ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2538.59,
            "unit": "ms",
            "extra": "min 2530.36ms, stddev 14.36ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2636.22,
            "unit": "ms",
            "extra": "min 2618.44ms, stddev 22.47ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "610b6411579f026de0cec1da155a18e461f527ff",
          "message": "fix(dev): honour the instance data directory in electron\n\n`pnpm dev --instance` hands the electron child five instance variables\n(scripts/dev/services.ts). Four of them, the ports, are read in\napplication.ts. ROTKI_INSTANCE_DATA_DIR was read nowhere: it appeared\nexactly once in the tree, on the line that writes it.\n\nSo an instance isolated its ports and then opened the shared data\ndirectory anyway. It took that directory's lock, which meant an instance\ncould not run beside another rotki at all — it exited with code 3,\n\"data directory is already in use\" — and the ~5 GB the instance had just\nseeded went unused.\n\nloadConfig now applies the variable after the config file, so the\ninstance wins: an instance exists precisely so as not to touch the\nshared data. That meant dropping the early return for a missing config\nfile, which is the common case and would have skipped the override.\n\nAn empty value is ignored rather than treated as a directory, so an\nunset instance cannot blank out a configured data-dir.",
          "timestamp": "2026-08-14T14:47:17Z",
          "url": "https://github.com/rotki/rotki/commit/610b6411579f026de0cec1da155a18e461f527ff"
        },
        "date": 1786848526799,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1740.7,
            "unit": "ms",
            "extra": "min 1737.72ms, stddev 1618.21ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1271.44,
            "unit": "ms",
            "extra": "min 1257.76ms, stddev 397.54ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.72,
            "unit": "ms",
            "extra": "min 5.55ms, stddev 0.14ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.97,
            "unit": "ms",
            "extra": "min 35.7ms, stddev 1.29ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.23,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.32ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.12ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 119.9,
            "unit": "ms",
            "extra": "min 118.26ms, stddev 11.72ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 82.27,
            "unit": "ms",
            "extra": "min 80.17ms, stddev 1.65ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1740.43,
            "unit": "ms",
            "extra": "min 1738.71ms, stddev 3.36ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1346.16,
            "unit": "ms",
            "extra": "min 1324.54ms, stddev 10.3ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1049.52,
            "unit": "ms",
            "extra": "min 1045.01ms, stddev 4.63ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1055.98,
            "unit": "ms",
            "extra": "min 1047.14ms, stddev 4.1ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1166.01,
            "unit": "ms",
            "extra": "min 1159.96ms, stddev 4.34ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1046.15,
            "unit": "ms",
            "extra": "min 1040.8ms, stddev 3.42ms"
          },
          {
            "name": "whale/asset_search",
            "value": 36.11,
            "unit": "ms",
            "extra": "min 34.91ms, stddev 1.55ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.15ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.87,
            "unit": "ms",
            "extra": "min 1.76ms, stddev 0.11ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2556.97,
            "unit": "ms",
            "extra": "min 2536.07ms, stddev 9.89ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2668.48,
            "unit": "ms",
            "extra": "min 2647.07ms, stddev 23.1ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "7561ca1c417ba57c6bd95bdd608ca676d5d77d8d",
          "message": "refactor(frontend): finish the vuelidate migration\n\nThe matching settings menu was the last root. Its two bounds move into\nasset-movement-matching-settings.ts with a spec, and each field now answers for itself: the rule it\nreplaces asked the whole validator whether anything was wrong, so an out-of-range tolerance\nsilently stopped the unrelated time range from saving.\n\nWith that gone the rest follows. useValidation held only callIfValid, which the menu was the last\ncaller of, and toMessages leaves validation.ts, which keeps the character helper it also holds.\n\nUnderlyingTokenManager's spec no longer builds a vuelidate parent to prove the staging row stays\nout of it. There is no ambient collector to be caught by any more: a zod form is local, and that\ncomponent exposes nothing, which is what the test says now.\n\n@vuelidate/core and @vuelidate/validators leave package.json and the catalog.",
          "timestamp": "2026-08-14T15:45:39Z",
          "url": "https://github.com/rotki/rotki/commit/7561ca1c417ba57c6bd95bdd608ca676d5d77d8d"
        },
        "date": 1786934868254,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1689.77,
            "unit": "ms",
            "extra": "min 1688.11ms, stddev 1593.87ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1244.28,
            "unit": "ms",
            "extra": "min 1238.72ms, stddev 374.78ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.57,
            "unit": "ms",
            "extra": "min 5.44ms, stddev 0.15ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.77,
            "unit": "ms",
            "extra": "min 35.01ms, stddev 0.46ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.8,
            "unit": "ms",
            "extra": "min 1.7ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 115.55,
            "unit": "ms",
            "extra": "min 114.11ms, stddev 19.37ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 80.68,
            "unit": "ms",
            "extra": "min 79.34ms, stddev 0.75ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1687.79,
            "unit": "ms",
            "extra": "min 1687.52ms, stddev 2.38ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1312.63,
            "unit": "ms",
            "extra": "min 1305.88ms, stddev 8.6ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1036.91,
            "unit": "ms",
            "extra": "min 1034.8ms, stddev 2.77ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1036.92,
            "unit": "ms",
            "extra": "min 1033.62ms, stddev 1.97ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1147.62,
            "unit": "ms",
            "extra": "min 1146.89ms, stddev 2.24ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1031.29,
            "unit": "ms",
            "extra": "min 1029.45ms, stddev 2.85ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.64,
            "unit": "ms",
            "extra": "min 35.12ms, stddev 0.86ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.09ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.8,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.11ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2518.64,
            "unit": "ms",
            "extra": "min 2505.18ms, stddev 8.51ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2627.84,
            "unit": "ms",
            "extra": "min 2621.95ms, stddev 8.68ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "79bf87f41a855da7decc255a2db5acbd07788987",
          "message": "fix(frontend): keep the row context's parts internal\n\nknip fails the build on an unused export, and the four interfaces the row\ncontext is composed from are only ever referenced by HistoryEventsRowContext\nin the same file.",
          "timestamp": "2026-08-17T11:30:09Z",
          "url": "https://github.com/rotki/rotki/commit/79bf87f41a855da7decc255a2db5acbd07788987"
        },
        "date": 1787020955944,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1435.35,
            "unit": "ms",
            "extra": "min 1382.3ms, stddev 1331.63ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1269.53,
            "unit": "ms",
            "extra": "min 990.42ms, stddev 387.51ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.41,
            "unit": "ms",
            "extra": "min 4.23ms, stddev 0.19ms"
          },
          {
            "name": "small/asset_search",
            "value": 29.58,
            "unit": "ms",
            "extra": "min 28.34ms, stddev 0.97ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.51ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.38,
            "unit": "ms",
            "extra": "min 1.32ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 85.81,
            "unit": "ms",
            "extra": "min 83.36ms, stddev 1.7ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 57.52,
            "unit": "ms",
            "extra": "min 56.23ms, stddev 126.99ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1488.01,
            "unit": "ms",
            "extra": "min 1325.73ms, stddev 112.24ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1193.87,
            "unit": "ms",
            "extra": "min 1078.13ms, stddev 156.71ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 895.76,
            "unit": "ms",
            "extra": "min 892.35ms, stddev 2.76ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 896.88,
            "unit": "ms",
            "extra": "min 894.79ms, stddev 2.07ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 983.62,
            "unit": "ms",
            "extra": "min 981.65ms, stddev 7.78ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 890.99,
            "unit": "ms",
            "extra": "min 887.64ms, stddev 5.74ms"
          },
          {
            "name": "whale/asset_search",
            "value": 30.1,
            "unit": "ms",
            "extra": "min 28.78ms, stddev 1.08ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.67,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.49,
            "unit": "ms",
            "extra": "min 1.48ms, stddev 0.01ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2133.38,
            "unit": "ms",
            "extra": "min 2115.51ms, stddev 25.58ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2819.71,
            "unit": "ms",
            "extra": "min 2573.12ms, stddev 398.81ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7dd1115df55f9ce2b0663d03fbd5988fb78b54d9",
          "message": "Improvements on matching with socket decoded txs (#12949)",
          "timestamp": "2026-08-18T15:46:59Z",
          "url": "https://github.com/rotki/rotki/commit/7dd1115df55f9ce2b0663d03fbd5988fb78b54d9"
        },
        "date": 1787107530411,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1743.44,
            "unit": "ms",
            "extra": "min 1742.33ms, stddev 1588.48ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1309.4,
            "unit": "ms",
            "extra": "min 1290.71ms, stddev 370.69ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.66,
            "unit": "ms",
            "extra": "min 5.53ms, stddev 0.08ms"
          },
          {
            "name": "small/asset_search",
            "value": 36.79,
            "unit": "ms",
            "extra": "min 36.33ms, stddev 1.05ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.2,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.35ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.79,
            "unit": "ms",
            "extra": "min 1.76ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 118.06,
            "unit": "ms",
            "extra": "min 116.8ms, stddev 1.05ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.94,
            "unit": "ms",
            "extra": "min 81.37ms, stddev 1.03ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1744.74,
            "unit": "ms",
            "extra": "min 1738.52ms, stddev 3.91ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1377.75,
            "unit": "ms",
            "extra": "min 1359.88ms, stddev 11.05ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1055.65,
            "unit": "ms",
            "extra": "min 1049.99ms, stddev 3.47ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1056.25,
            "unit": "ms",
            "extra": "min 1054.67ms, stddev 2.36ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1170.66,
            "unit": "ms",
            "extra": "min 1158.43ms, stddev 6.3ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1048.66,
            "unit": "ms",
            "extra": "min 1042.18ms, stddev 4.92ms"
          },
          {
            "name": "whale/asset_search",
            "value": 36.15,
            "unit": "ms",
            "extra": "min 35.47ms, stddev 0.98ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.87,
            "unit": "ms",
            "extra": "min 1.77ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2572.86,
            "unit": "ms",
            "extra": "min 2557.37ms, stddev 8.1ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2700.28,
            "unit": "ms",
            "extra": "min 2679.74ms, stddev 12.37ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "ee31084f967d41c573e165e9d1ab50e906dbaa55",
          "message": "fix(frontend): stop hover hijacking the pill filter list\n\nThe option list set its highlight from a bare mousemove. The list is\nvirtualized and the arrow keys scroll it, so a row the user never pointed at\narrives under a cursor that has not moved, and the browser reports that as a\nmousemove at unchanged coordinates. Obeying it hands the highlight straight\nback, so the arrows could not advance past one row and a wheel scroll dragged\nthe highlight along with it.\n\nPointer moves are now taken only when the coordinates actually changed.\n\nSame defect and same fix as the send form's token picker in #12961, which is\nwhere it was spotted; this list is the other virtualized picker in the app.",
          "timestamp": "2026-08-19T15:24:59Z",
          "url": "https://github.com/rotki/rotki/commit/ee31084f967d41c573e165e9d1ab50e906dbaa55"
        },
        "date": 1787193812008,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1378.56,
            "unit": "ms",
            "extra": "min 1283.25ms, stddev 1560.07ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1021.65,
            "unit": "ms",
            "extra": "min 994.48ms, stddev 299.26ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.38,
            "unit": "ms",
            "extra": "min 4.24ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 27.88,
            "unit": "ms",
            "extra": "min 27.36ms, stddev 0.26ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.79,
            "unit": "ms",
            "extra": "min 1.61ms, stddev 0.13ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.47,
            "unit": "ms",
            "extra": "min 1.36ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 82.6,
            "unit": "ms",
            "extra": "min 80.6ms, stddev 6.37ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 60.28,
            "unit": "ms",
            "extra": "min 56.62ms, stddev 26.73ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1276.62,
            "unit": "ms",
            "extra": "min 1275.01ms, stddev 177.08ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1082.49,
            "unit": "ms",
            "extra": "min 1046.33ms, stddev 248.0ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 888.58,
            "unit": "ms",
            "extra": "min 884.21ms, stddev 4.88ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 886.48,
            "unit": "ms",
            "extra": "min 880.19ms, stddev 8.48ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 976.62,
            "unit": "ms",
            "extra": "min 971.01ms, stddev 6.57ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 885.44,
            "unit": "ms",
            "extra": "min 876.96ms, stddev 5.44ms"
          },
          {
            "name": "whale/asset_search",
            "value": 27.61,
            "unit": "ms",
            "extra": "min 27.54ms, stddev 0.46ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.63,
            "unit": "ms",
            "extra": "min 1.61ms, stddev 0.12ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.4,
            "unit": "ms",
            "extra": "min 1.37ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2140.14,
            "unit": "ms",
            "extra": "min 2099.41ms, stddev 26.51ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2302.94,
            "unit": "ms",
            "extra": "min 2220.35ms, stddev 138.91ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "78f86bda7e29e5f4aa3471f6c4fa9b50f993beee",
          "message": "Fix the ETH staking total when filtering (#12974)\n\n* fix(staking): correct staked total when filtering\n\nApplying a validator filter left the staked total showing a number that\nbelonged to a different filter, so it disagreed with the validator count\nbeside it. Two causes, both here.\n\nRequests were not ordered. Filter changes run concurrently, so whichever\nresponse landed last won rather than the one belonging to the newest\nfilter. The total is now keyed to the filter it was asked for, and an\nanswer is dropped once a newer filter supersedes it. Keyed by filter\nrather than by call on purpose: the premium component re-emits\n`update:filter` after every change, so the same filter is requested\ntwice as a matter of course and both answers are equally valid.\n\nThe recompute also went through the async task orchestrator, so a\nmillisecond-scale database read arrived on the polling cadence and the\ntotal trailed the count beside it by roughly two seconds. It now uses a\nsynchronous sibling of the validators query, which drops that to well\nunder a tenth of a second. The async query is untouched for the actual\nvalidator fetch, which is a real background job.\n\nA selection made only of exited validators still totals zero. That is\nthe backend contract, since balances are only reported for validators\nthat have not exited.\n\n* feat(staking): show optional API key in a popover\n\nThe Beaconcha.in prompt occupied a full-width row on every visit to the\nETH staking page, for a key the page works perfectly well without. A\nnotice that is always present stops being read, and it sat directly\nabove a second alert.\n\nIt now sits in the page header as a button that opens the same guidance\non demand, and it can be dismissed for good. The dismissal is persisted\nin a new frontend setting, so it does not return on the next login. The\nsetting takes no `.catch`: an unreadable value should surface rather\nthan silently re-show every prompt.\n\nProminence follows severity. A missing consensus RPC means there is no\nstaking data at all, which is a fault rather than an offer, so that case\nkeeps the inline alert and cannot be dismissed.\n\nRuiMenu supplies neither the disclosure semantics nor the focus move, so\nboth are wired here: the trigger announces `aria-haspopup` and its\nexpanded state, the panel is a labelled dialog, focus enters it on open\nand returns to the trigger on close. Without the focus move the panel is\nteleported to the end of the document and a keyboard user reaches its\nlink only after tabbing through the rest of the page.",
          "timestamp": "2026-08-20T14:57:25Z",
          "url": "https://github.com/rotki/rotki/commit/78f86bda7e29e5f4aa3471f6c4fa9b50f993beee"
        },
        "date": 1787280634750,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1740.92,
            "unit": "ms",
            "extra": "min 1688.23ms, stddev 1591.79ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1253.16,
            "unit": "ms",
            "extra": "min 1244.97ms, stddev 395.15ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.56,
            "unit": "ms",
            "extra": "min 5.43ms, stddev 0.24ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.25,
            "unit": "ms",
            "extra": "min 35.04ms, stddev 0.81ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.84,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 105.28,
            "unit": "ms",
            "extra": "min 103.81ms, stddev 1.53ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 79.34,
            "unit": "ms",
            "extra": "min 76.47ms, stddev 1.76ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1740.49,
            "unit": "ms",
            "extra": "min 1687.34ms, stddev 44.12ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1323.33,
            "unit": "ms",
            "extra": "min 1315.55ms, stddev 7.6ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1037,
            "unit": "ms",
            "extra": "min 1032.12ms, stddev 3.46ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1037.95,
            "unit": "ms",
            "extra": "min 1033.8ms, stddev 3.13ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1146.64,
            "unit": "ms",
            "extra": "min 1141.72ms, stddev 2.73ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1027.96,
            "unit": "ms",
            "extra": "min 1026.2ms, stddev 1.43ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.64,
            "unit": "ms",
            "extra": "min 34.75ms, stddev 0.91ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 2.01ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.77,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2461.92,
            "unit": "ms",
            "extra": "min 2451.77ms, stddev 8.92ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1744.85,
            "unit": "ms",
            "extra": "min 1735.23ms, stddev 8.6ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "ef14aadd1f387a199731fcc03254463b45b6e0cb",
          "message": "fix(notifications): report monerium success inline only\n\nA completed authorization raised a notification saying it had worked,\nfor something the user was already looking at: the card flips to its\nconnected state naming the account as soon as the token round trip\nlands. The entry then had to be dismissed by hand, and it sat in the\nsame group as the \"opening browser\" step and the session-expired\nwarning, so the trail of the flow outlived the flow.\n\nSuccess now raises nothing and clears that group instead, which also\nretires the expiry warning the re-authentication just resolved. One\nremoval is enough because a group holds a single entry, the dispatcher\nreplacing rather than appending. Failures still report, since nothing\non the card shows them.\n\nThe card also drops to one notification composable: useNotifications\ncovers both notify and removeMatching, and its Notification type is the\nsame SemiPartial the card was already building.",
          "timestamp": "2026-08-21T13:28:52Z",
          "url": "https://github.com/rotki/rotki/commit/ef14aadd1f387a199731fcc03254463b45b6e0cb"
        },
        "date": 1787366411526,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1749.62,
            "unit": "ms",
            "extra": "min 1740.35ms, stddev 1564.66ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1251.88,
            "unit": "ms",
            "extra": "min 1246.53ms, stddev 383.69ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.53,
            "unit": "ms",
            "extra": "min 5.38ms, stddev 0.18ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.33,
            "unit": "ms",
            "extra": "min 34.93ms, stddev 0.41ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.83,
            "unit": "ms",
            "extra": "min 1.77ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 105.07,
            "unit": "ms",
            "extra": "min 103.81ms, stddev 1.11ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 77.94,
            "unit": "ms",
            "extra": "min 77.63ms, stddev 0.35ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1739.2,
            "unit": "ms",
            "extra": "min 1689.83ms, stddev 24.29ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1328.35,
            "unit": "ms",
            "extra": "min 1318.04ms, stddev 5.5ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1045.84,
            "unit": "ms",
            "extra": "min 1042.77ms, stddev 4.36ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1048.72,
            "unit": "ms",
            "extra": "min 1043.79ms, stddev 4.06ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1158.82,
            "unit": "ms",
            "extra": "min 1149.81ms, stddev 4.48ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1040.18,
            "unit": "ms",
            "extra": "min 1033.27ms, stddev 4.53ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.52,
            "unit": "ms",
            "extra": "min 35.12ms, stddev 0.27ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.86,
            "unit": "ms",
            "extra": "min 1.77ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2480.31,
            "unit": "ms",
            "extra": "min 2473.37ms, stddev 10.82ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1773.26,
            "unit": "ms",
            "extra": "min 1759.07ms, stddev 10.88ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "ef14aadd1f387a199731fcc03254463b45b6e0cb",
          "message": "fix(notifications): report monerium success inline only\n\nA completed authorization raised a notification saying it had worked,\nfor something the user was already looking at: the card flips to its\nconnected state naming the account as soon as the token round trip\nlands. The entry then had to be dismissed by hand, and it sat in the\nsame group as the \"opening browser\" step and the session-expired\nwarning, so the trail of the flow outlived the flow.\n\nSuccess now raises nothing and clears that group instead, which also\nretires the expiry warning the re-authentication just resolved. One\nremoval is enough because a group holds a single entry, the dispatcher\nreplacing rather than appending. Failures still report, since nothing\non the card shows them.\n\nThe card also drops to one notification composable: useNotifications\ncovers both notify and removeMatching, and its Notification type is the\nsame SemiPartial the card was already building.",
          "timestamp": "2026-08-21T13:28:52Z",
          "url": "https://github.com/rotki/rotki/commit/ef14aadd1f387a199731fcc03254463b45b6e0cb"
        },
        "date": 1787453421891,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1128.69,
            "unit": "ms",
            "extra": "min 1120.68ms, stddev 1261.6ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1056.18,
            "unit": "ms",
            "extra": "min 866.82ms, stddev 284.85ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.96,
            "unit": "ms",
            "extra": "min 3.68ms, stddev 0.22ms"
          },
          {
            "name": "small/asset_search",
            "value": 23.48,
            "unit": "ms",
            "extra": "min 23.21ms, stddev 1.61ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.59,
            "unit": "ms",
            "extra": "min 1.37ms, stddev 0.16ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.33,
            "unit": "ms",
            "extra": "min 1.14ms, stddev 0.14ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 62.27,
            "unit": "ms",
            "extra": "min 60.59ms, stddev 5.7ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 53.22,
            "unit": "ms",
            "extra": "min 47.54ms, stddev 25.85ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1170.94,
            "unit": "ms",
            "extra": "min 1120.23ms, stddev 56.99ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 974.92,
            "unit": "ms",
            "extra": "min 954.75ms, stddev 59.99ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 769.02,
            "unit": "ms",
            "extra": "min 763.43ms, stddev 17.8ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 766.31,
            "unit": "ms",
            "extra": "min 759.15ms, stddev 5.0ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 846.77,
            "unit": "ms",
            "extra": "min 842.83ms, stddev 2.51ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 761.02,
            "unit": "ms",
            "extra": "min 757.1ms, stddev 6.25ms"
          },
          {
            "name": "whale/asset_search",
            "value": 23.69,
            "unit": "ms",
            "extra": "min 22.82ms, stddev 1.64ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.49ms, stddev 0.13ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.34,
            "unit": "ms",
            "extra": "min 1.31ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1794.18,
            "unit": "ms",
            "extra": "min 1781.5ms, stddev 7.99ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1821.51,
            "unit": "ms",
            "extra": "min 1350.44ms, stddev 223.33ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "ef14aadd1f387a199731fcc03254463b45b6e0cb",
          "message": "fix(notifications): report monerium success inline only\n\nA completed authorization raised a notification saying it had worked,\nfor something the user was already looking at: the card flips to its\nconnected state naming the account as soon as the token round trip\nlands. The entry then had to be dismissed by hand, and it sat in the\nsame group as the \"opening browser\" step and the session-expired\nwarning, so the trail of the flow outlived the flow.\n\nSuccess now raises nothing and clears that group instead, which also\nretires the expiry warning the re-authentication just resolved. One\nremoval is enough because a group holds a single entry, the dispatcher\nreplacing rather than appending. Failures still report, since nothing\non the card shows them.\n\nThe card also drops to one notification composable: useNotifications\ncovers both notify and removeMatching, and its Notification type is the\nsame SemiPartial the card was already building.",
          "timestamp": "2026-08-21T13:28:52Z",
          "url": "https://github.com/rotki/rotki/commit/ef14aadd1f387a199731fcc03254463b45b6e0cb"
        },
        "date": 1787539898594,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1742.58,
            "unit": "ms",
            "extra": "min 1689.5ms, stddev 1706.96ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1284.71,
            "unit": "ms",
            "extra": "min 1268.8ms, stddev 396.09ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.67,
            "unit": "ms",
            "extra": "min 5.36ms, stddev 0.22ms"
          },
          {
            "name": "small/asset_search",
            "value": 38.68,
            "unit": "ms",
            "extra": "min 37.77ms, stddev 0.75ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.2,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.21ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.85,
            "unit": "ms",
            "extra": "min 1.68ms, stddev 0.16ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 98.02,
            "unit": "ms",
            "extra": "min 96.93ms, stddev 0.81ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 69.03,
            "unit": "ms",
            "extra": "min 68.62ms, stddev 0.78ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1686.8,
            "unit": "ms",
            "extra": "min 1635.97ms, stddev 30.5ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1319.56,
            "unit": "ms",
            "extra": "min 1311.44ms, stddev 11.17ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1135.26,
            "unit": "ms",
            "extra": "min 1127.85ms, stddev 5.18ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1137.16,
            "unit": "ms",
            "extra": "min 1127.2ms, stddev 4.93ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1244.51,
            "unit": "ms",
            "extra": "min 1232.99ms, stddev 6.76ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1121.33,
            "unit": "ms",
            "extra": "min 1112.49ms, stddev 4.47ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.98,
            "unit": "ms",
            "extra": "min 35.85ms, stddev 0.15ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.12ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.85,
            "unit": "ms",
            "extra": "min 1.66ms, stddev 0.13ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2632.58,
            "unit": "ms",
            "extra": "min 2621.67ms, stddev 9.46ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1825.29,
            "unit": "ms",
            "extra": "min 1802.47ms, stddev 11.37ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "58e30ab4c8f3f8e6f0c08b32e0f03a1ef496eeb0",
          "message": "chore(frontend): lint the test ids the first rules could not see\n\nCloses two of the three blind spots the guard rail shipped with:\n\n- a test id forwarded under a component's own attribute name. The rule's\n  `key` option goes through `toRegExp`, so widening it covers\n  `switch-test-id` / `field-test-id` on SettingToggleNumber.\n- a test id held in an object literal (`testId:`), which is how\n  CreateAccountIntroduction carries the ids for its two mode cards, and\n  a selector built as a template literal, which `Literal` never matches.\n\nThe third is genuinely unlintable: an id built at runtime, today only\n`tabTestId`. Its spec asserts the generated value never contains `__`.\n\nEach selector joins an existing `no-restricted-syntax` array rather than\narriving in its own block, because a flat config replaces a rule's\noptions rather than merging them. Each was confirmed by reintroducing a\nBEM id in that exact shape and watching the right rule fire.",
          "timestamp": "2026-08-24T15:05:39Z",
          "url": "https://github.com/rotki/rotki/commit/58e30ab4c8f3f8e6f0c08b32e0f03a1ef496eeb0"
        },
        "date": 1787625880837,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1628.54,
            "unit": "ms",
            "extra": "min 1526.13ms, stddev 1277.01ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1114.36,
            "unit": "ms",
            "extra": "min 968.39ms, stddev 297.61ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.23,
            "unit": "ms",
            "extra": "min 4.16ms, stddev 0.04ms"
          },
          {
            "name": "small/asset_search",
            "value": 27.86,
            "unit": "ms",
            "extra": "min 27.54ms, stddev 0.15ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.47ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.37,
            "unit": "ms",
            "extra": "min 1.3ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 72.16,
            "unit": "ms",
            "extra": "min 71.14ms, stddev 21.87ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 53.04,
            "unit": "ms",
            "extra": "min 52.48ms, stddev 0.69ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1584.13,
            "unit": "ms",
            "extra": "min 1526.47ms, stddev 104.22ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1117.75,
            "unit": "ms",
            "extra": "min 1027.9ms, stddev 98.49ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 882.47,
            "unit": "ms",
            "extra": "min 878.2ms, stddev 3.21ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 882.49,
            "unit": "ms",
            "extra": "min 878.95ms, stddev 2.6ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 969.58,
            "unit": "ms",
            "extra": "min 967.33ms, stddev 2.9ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 877.89,
            "unit": "ms",
            "extra": "min 871.54ms, stddev 3.37ms"
          },
          {
            "name": "whale/asset_search",
            "value": 27.69,
            "unit": "ms",
            "extra": "min 27.49ms, stddev 0.21ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.57,
            "unit": "ms",
            "extra": "min 1.49ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.33,
            "unit": "ms",
            "extra": "min 1.28ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2055.65,
            "unit": "ms",
            "extra": "min 2048.94ms, stddev 5.46ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1480.6,
            "unit": "ms",
            "extra": "min 1450.77ms, stddev 49.5ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "9665a8fff360bc53173fbb6b4b890a4832b77ddb",
          "message": "refactor(frontend): extract the liquity staking cluster\n\nCloses #13002. Batch D of #12964: one module, `staking/liquity/`, taken\nwhole. 157 tests in the module, 285 uncovered statements down to 26.\n\nThe two fat components carried 198 of those statements between them and\nare now wiring over three new modules:\n\n- `liquity-aggregation.ts` (100%) sums positions across addresses and\n  proxies. `aggregatedStake` and `aggregatedStakingPool` turned out to be\n  the same algorithm written twice, because a staking detail and a pool\n  detail are structurally identical, so both now call one generic\n  `aggregateEntries`.\n- `liquity-statistics.ts` (100%) holds the re-pricing and the profit and\n  loss arithmetic, taking a price lookup so it needs no store.\n- `liquity-assets.ts` gives the LUSD and LQTY identifiers one home; LUSD\n  had been declared separately in two components.\n\n`use-liquity-data-fetching.ts` had four near-identical fetchers, ~150\nlines differing in five values. They are now one `createFetch` over a\ndefinition, and the premium guard that three of them carry, and the\nfourth deliberately does not, is covered in both directions for the\nfirst time.\n\nThe view toggle became an `as const` object rather than a bare string\nunion, per the repo convention for new types.\n\n`LiquityPnlRow.vue` is deliberately left without a spec: it is pure\ndisplay with no branch, and a mount-only test would move the number\nwithout proving anything.\n\nTwo corrections found by writing the tests: the doc comment claiming an\nunpriced gain is valued at zero was wrong, since the price defaults to\none and only an explicit zero collapses the value; and a per-iteration\ndefensive copy in the aggregation reduce was redundant, because the\nfirst entry is already copied and every later field is reassigned.",
          "timestamp": "2026-08-25T15:08:02Z",
          "url": "https://github.com/rotki/rotki/commit/9665a8fff360bc53173fbb6b4b890a4832b77ddb"
        },
        "date": 1787712826603,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1996.45,
            "unit": "ms",
            "extra": "min 1992.34ms, stddev 1667.32ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1256.15,
            "unit": "ms",
            "extra": "min 1250.42ms, stddev 408.54ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.27,
            "unit": "ms",
            "extra": "min 5.21ms, stddev 0.04ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.87,
            "unit": "ms",
            "extra": "min 35.37ms, stddev 0.67ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.77,
            "unit": "ms",
            "extra": "min 1.7ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 94.17,
            "unit": "ms",
            "extra": "min 92.08ms, stddev 1.32ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 67.28,
            "unit": "ms",
            "extra": "min 66.8ms, stddev 1.33ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1996.11,
            "unit": "ms",
            "extra": "min 1994.65ms, stddev 24.25ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1333.08,
            "unit": "ms",
            "extra": "min 1326.23ms, stddev 6.97ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1134.85,
            "unit": "ms",
            "extra": "min 1128.81ms, stddev 4.72ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1135,
            "unit": "ms",
            "extra": "min 1126.3ms, stddev 5.95ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1246.47,
            "unit": "ms",
            "extra": "min 1239.07ms, stddev 6.35ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1123.88,
            "unit": "ms",
            "extra": "min 1117.69ms, stddev 8.43ms"
          },
          {
            "name": "whale/asset_search",
            "value": 36.12,
            "unit": "ms",
            "extra": "min 35.35ms, stddev 1.32ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.84,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.12ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2642.02,
            "unit": "ms",
            "extra": "min 2635.65ms, stddev 7.36ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1823.64,
            "unit": "ms",
            "extra": "min 1808.27ms, stddev 15.52ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "da657112eff8974f3151d623dccaf90caf883700",
          "message": "refactor(frontend): filter disabled chains at the door\n\nfilterDisabledChainAccounts was called three times on the way to a refresh:\ntwice in use-refresh-transactions before novelty detection, and again inside\nresolveRefreshTargets. Each call site carried a comment asserting the ordering\nmattered, and the one with the strongest wording sat where the rule was not in\neffect at all -- it runs after novelty, which is already a parameter there.\n\nFilter at the two places accounts enter the module instead. getAccountsByChainType\nis the funnel every getter reads through, so filtering there means no getter in\nuse-history-transaction-accounts can return a disabled account. A caller-supplied\nlist is the only other door, and resolveInputAccounts covers it.\n\nresolveRefreshTargets's no-novelty branch read payload.accounts directly, skipping\neverything resolved upstream -- which is what the third filter was really covering.\nIt now takes the resolved list through opts.inputAccounts and the payload parameter\nnarrows to exchanges.\n\nThe five filterDisabledChainAccounts tests duplicated use-disabled-chains.spec.ts\nat one remove; they are replaced by four asserting the invariant at the source.\nBoth doors were negative-controlled: removing the source filter fails all four,\nremoving the caller filter fails the two in use-refresh-transactions.",
          "timestamp": "2026-08-25T21:51:28Z",
          "url": "https://github.com/rotki/rotki/commit/da657112eff8974f3151d623dccaf90caf883700"
        },
        "date": 1787831825168,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1993.98,
            "unit": "ms",
            "extra": "min 1991.42ms, stddev 1601.21ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1260.17,
            "unit": "ms",
            "extra": "min 1248.11ms, stddev 392.09ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.4,
            "unit": "ms",
            "extra": "min 5.26ms, stddev 0.12ms"
          },
          {
            "name": "small/asset_search",
            "value": 36.24,
            "unit": "ms",
            "extra": "min 35.42ms, stddev 0.4ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.86,
            "unit": "ms",
            "extra": "min 1.68ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 94,
            "unit": "ms",
            "extra": "min 93.08ms, stddev 0.48ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 67.14,
            "unit": "ms",
            "extra": "min 66.85ms, stddev 0.54ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1945.22,
            "unit": "ms",
            "extra": "min 1941.08ms, stddev 22.27ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1328.82,
            "unit": "ms",
            "extra": "min 1326.64ms, stddev 10.06ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1130.2,
            "unit": "ms",
            "extra": "min 1126.87ms, stddev 4.97ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1132.07,
            "unit": "ms",
            "extra": "min 1126.63ms, stddev 2.54ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1241.86,
            "unit": "ms",
            "extra": "min 1240.09ms, stddev 1.7ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1121.98,
            "unit": "ms",
            "extra": "min 1119.15ms, stddev 2.32ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.66,
            "unit": "ms",
            "extra": "min 35.38ms, stddev 0.22ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.98,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.71,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2635.41,
            "unit": "ms",
            "extra": "min 2626.64ms, stddev 5.38ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1813.37,
            "unit": "ms",
            "extra": "min 1807.63ms, stddev 5.78ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "819b026f21c666d51d13411916581f439f9afd22",
          "message": "Merge remote-tracking branch 'upstream/bugfixes' into develop\n\n# Conflicts:\n#\tdocs/changelog.rst\n#\tfrontend/app/src/modules/balances/use-balance-fetching.spec.ts\n#\tfrontend/app/src/modules/balances/use-balance-fetching.ts\n#\trotkehlchen/data/global.db",
          "timestamp": "2026-08-27T20:31:41Z",
          "url": "https://github.com/rotki/rotki/commit/819b026f21c666d51d13411916581f439f9afd22"
        },
        "date": 1787923190125,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1898.33,
            "unit": "ms",
            "extra": "min 1836.55ms, stddev 1456.87ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1210.92,
            "unit": "ms",
            "extra": "min 1059.41ms, stddev 333.69ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.88,
            "unit": "ms",
            "extra": "min 4.8ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 31.82,
            "unit": "ms",
            "extra": "min 31.35ms, stddev 0.21ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.96ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.68,
            "unit": "ms",
            "extra": "min 1.57ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 85.39,
            "unit": "ms",
            "extra": "min 85.04ms, stddev 7.15ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.62,
            "unit": "ms",
            "extra": "min 55.16ms, stddev 22.23ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1789.68,
            "unit": "ms",
            "extra": "min 1786.03ms, stddev 65.91ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1218.32,
            "unit": "ms",
            "extra": "min 1145.5ms, stddev 116.64ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 882.89,
            "unit": "ms",
            "extra": "min 878.96ms, stddev 8.0ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 887.6,
            "unit": "ms",
            "extra": "min 872.81ms, stddev 7.35ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 976.21,
            "unit": "ms",
            "extra": "min 971.65ms, stddev 5.26ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 882.08,
            "unit": "ms",
            "extra": "min 871.69ms, stddev 5.82ms"
          },
          {
            "name": "whale/asset_search",
            "value": 31.83,
            "unit": "ms",
            "extra": "min 31.25ms, stddev 0.35ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.66,
            "unit": "ms",
            "extra": "min 1.55ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1336.91,
            "unit": "ms",
            "extra": "min 1327.28ms, stddev 7.5ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1594.43,
            "unit": "ms",
            "extra": "min 1491.81ms, stddev 83.19ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "eb39ab02a65fe37fd96a2d3bf07c09b8df997819",
          "message": "refactor(frontend): let the code carry the intent, not comments\n\nDrains the comment-run backlog across assets, accounts, core and\nhistory, taking each to zero, and writes the rule down so it does not\nhave to be re-derived.\n\nA comment explaining code is treated as a defect in the code. Each one\nis enforced, encoded as a name, moved to the enclosing declaration's\nTSDoc, folded into a test title, or deleted. Shortening it to fit a\nlint threshold is not an outcome.\n\nFacts restated at every call site move to the shared code that owns\nthem: submitTask's dedup contract, FieldDef's per-keystroke resolver\ncost and pill-absence default, createItemCacheStorage's injection,\nassetSuggestions, useSharedFieldResolvers, and the table provenance\nmodel. Duplicated logic goes with them - one useFeeRows for three swap\nforms, one collection factory in the tokens DB, one settleMountedWork\nfor five form specs.\n\nBehaviour that only a comment asserted becomes a test:\nHistoryRedecodeSelection had no spec and now pins that every decodable\nchain is offered; listIssues pins that it strips the ordering params\nthe endpoint rejects.\n\nFixes four callers that read an activity's result from a closure the\nrun body assigned, which a deduped caller never executes, so a success\nreturned nothing: ERC20 token lookup, ENS force-update, and Gnosis Pay\nnonce and verification. Adds local/no-closure-result-in-activity-run,\nwhich found three of them.\n\nFourteen comments were wrong rather than stale, including two claiming\nbehaviour the code contradicts: autostart being Electron-only, and\nIndexedDB logging being production-only when it runs unpackaged.\n\nRatchet: 1471 -> 481.",
          "timestamp": "2026-08-27T21:18:08Z",
          "url": "https://github.com/rotki/rotki/commit/eb39ab02a65fe37fd96a2d3bf07c09b8df997819"
        },
        "date": 1787991303007,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1524.94,
            "unit": "ms",
            "extra": "min 1473.58ms, stddev 1306.03ms"
          },
          {
            "name": "small/user_unlock",
            "value": 909.92,
            "unit": "ms",
            "extra": "min 857.88ms, stddev 363.17ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.26,
            "unit": "ms",
            "extra": "min 4.07ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 26.5,
            "unit": "ms",
            "extra": "min 26.13ms, stddev 0.2ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.65,
            "unit": "ms",
            "extra": "min 1.61ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.35,
            "unit": "ms",
            "extra": "min 1.31ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 69.84,
            "unit": "ms",
            "extra": "min 69.36ms, stddev 0.56ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 45.98,
            "unit": "ms",
            "extra": "min 45.71ms, stddev 0.4ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1476.22,
            "unit": "ms",
            "extra": "min 1472.41ms, stddev 23.83ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 937.5,
            "unit": "ms",
            "extra": "min 902.57ms, stddev 45.17ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 747.44,
            "unit": "ms",
            "extra": "min 741.13ms, stddev 17.46ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 743.19,
            "unit": "ms",
            "extra": "min 740.68ms, stddev 11.57ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 819.84,
            "unit": "ms",
            "extra": "min 814.52ms, stddev 6.52ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 739.37,
            "unit": "ms",
            "extra": "min 734.89ms, stddev 7.31ms"
          },
          {
            "name": "whale/asset_search",
            "value": 26.91,
            "unit": "ms",
            "extra": "min 26.25ms, stddev 0.43ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.65ms, stddev 0.12ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.52,
            "unit": "ms",
            "extra": "min 1.36ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1122.23,
            "unit": "ms",
            "extra": "min 1115.87ms, stddev 6.47ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1281.9,
            "unit": "ms",
            "extra": "min 1238.23ms, stddev 233.9ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "eb39ab02a65fe37fd96a2d3bf07c09b8df997819",
          "message": "refactor(frontend): let the code carry the intent, not comments\n\nDrains the comment-run backlog across assets, accounts, core and\nhistory, taking each to zero, and writes the rule down so it does not\nhave to be re-derived.\n\nA comment explaining code is treated as a defect in the code. Each one\nis enforced, encoded as a name, moved to the enclosing declaration's\nTSDoc, folded into a test title, or deleted. Shortening it to fit a\nlint threshold is not an outcome.\n\nFacts restated at every call site move to the shared code that owns\nthem: submitTask's dedup contract, FieldDef's per-keystroke resolver\ncost and pill-absence default, createItemCacheStorage's injection,\nassetSuggestions, useSharedFieldResolvers, and the table provenance\nmodel. Duplicated logic goes with them - one useFeeRows for three swap\nforms, one collection factory in the tokens DB, one settleMountedWork\nfor five form specs.\n\nBehaviour that only a comment asserted becomes a test:\nHistoryRedecodeSelection had no spec and now pins that every decodable\nchain is offered; listIssues pins that it strips the ordering params\nthe endpoint rejects.\n\nFixes four callers that read an activity's result from a closure the\nrun body assigned, which a deduped caller never executes, so a success\nreturned nothing: ERC20 token lookup, ENS force-update, and Gnosis Pay\nnonce and verification. Adds local/no-closure-result-in-activity-run,\nwhich found three of them.\n\nFourteen comments were wrong rather than stale, including two claiming\nbehaviour the code contradicts: autostart being Electron-only, and\nIndexedDB logging being production-only when it runs unpackaged.\n\nRatchet: 1471 -> 481.",
          "timestamp": "2026-08-27T21:18:08Z",
          "url": "https://github.com/rotki/rotki/commit/eb39ab02a65fe37fd96a2d3bf07c09b8df997819"
        },
        "date": 1788074105135,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2093.28,
            "unit": "ms",
            "extra": "min 1888.08ms, stddev 1253.55ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1185.86,
            "unit": "ms",
            "extra": "min 1021.91ms, stddev 320.37ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.82,
            "unit": "ms",
            "extra": "min 4.75ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 32.44,
            "unit": "ms",
            "extra": "min 31.39ms, stddev 1.35ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.83,
            "unit": "ms",
            "extra": "min 1.81ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.52,
            "unit": "ms",
            "extra": "min 1.45ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.83,
            "unit": "ms",
            "extra": "min 85.54ms, stddev 2.76ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 57.89,
            "unit": "ms",
            "extra": "min 56.44ms, stddev 54.34ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1889.15,
            "unit": "ms",
            "extra": "min 1836.81ms, stddev 35.95ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1117.6,
            "unit": "ms",
            "extra": "min 1108.08ms, stddev 151.59ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 882.64,
            "unit": "ms",
            "extra": "min 880.41ms, stddev 1.49ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 883.26,
            "unit": "ms",
            "extra": "min 882.22ms, stddev 1.22ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 969.62,
            "unit": "ms",
            "extra": "min 967.25ms, stddev 1.51ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 875.44,
            "unit": "ms",
            "extra": "min 874.82ms, stddev 1.65ms"
          },
          {
            "name": "whale/asset_search",
            "value": 32.1,
            "unit": "ms",
            "extra": "min 31.82ms, stddev 0.17ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.82,
            "unit": "ms",
            "extra": "min 1.73ms, stddev 0.04ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.54,
            "unit": "ms",
            "extra": "min 1.41ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1334.69,
            "unit": "ms",
            "extra": "min 1327.73ms, stddev 11.81ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1854.77,
            "unit": "ms",
            "extra": "min 1475.78ms, stddev 279.41ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01cc4a7e0cd2ebd71253a2bef30e069f288ce7bd",
          "message": "Close retained database cursors on shutdown (#13031)\n\nSQLite connection.close() uses sqlite3_close_v2(), which marks the connection closed but defers releasing the database handle while cursor statements are still alive. The asset update tests relied on cursor destruction to release those statements. With Python 3.14t that destruction is no longer reliably immediate, and Windows consequently rejected removal of global.db with WinError 32.\n\nTrack each DBConnection's cursors through weak references, remove cursors from that tracking set when they are explicitly closed, and close any survivors before closing the underlying connection. Weak references avoid extending cursor lifetimes while making connection shutdown deterministic. Add a regression test proving that a cursor retained by its caller is closed by connection shutdown.",
          "timestamp": "2026-08-30T18:34:36Z",
          "url": "https://github.com/rotki/rotki/commit/01cc4a7e0cd2ebd71253a2bef30e069f288ce7bd"
        },
        "date": 1788161358833,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2514.95,
            "unit": "ms",
            "extra": "min 2462.93ms, stddev 1778.41ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1397.72,
            "unit": "ms",
            "extra": "min 1327.16ms, stddev 439.47ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.92,
            "unit": "ms",
            "extra": "min 6.6ms, stddev 0.37ms"
          },
          {
            "name": "small/asset_search",
            "value": 43.38,
            "unit": "ms",
            "extra": "min 43.01ms, stddev 0.8ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.44,
            "unit": "ms",
            "extra": "min 2.27ms, stddev 0.15ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 1.98ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 129.72,
            "unit": "ms",
            "extra": "min 127.54ms, stddev 1.58ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.31,
            "unit": "ms",
            "extra": "min 84.09ms, stddev 2.01ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2467.47,
            "unit": "ms",
            "extra": "min 2412.31ms, stddev 59.2ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1442.57,
            "unit": "ms",
            "extra": "min 1396.75ms, stddev 32.42ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1050.88,
            "unit": "ms",
            "extra": "min 1050.11ms, stddev 2.53ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1052.58,
            "unit": "ms",
            "extra": "min 1050.82ms, stddev 3.63ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1158.97,
            "unit": "ms",
            "extra": "min 1155.78ms, stddev 2.77ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1045.1,
            "unit": "ms",
            "extra": "min 1042.47ms, stddev 3.4ms"
          },
          {
            "name": "whale/asset_search",
            "value": 44.88,
            "unit": "ms",
            "extra": "min 41.71ms, stddev 1.58ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.43,
            "unit": "ms",
            "extra": "min 2.34ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 2.01ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1648.51,
            "unit": "ms",
            "extra": "min 1634.57ms, stddev 11.32ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1819.47,
            "unit": "ms",
            "extra": "min 1789.8ms, stddev 18.89ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "295af7d6c2569cb71f898b6650b39693d1312a2d",
          "message": "Add coinbase as price source (#13013)\n\n* Add coinbase as price source\n\n* Improvements",
          "timestamp": "2026-08-31T13:08:42Z",
          "url": "https://github.com/rotki/rotki/commit/295af7d6c2569cb71f898b6650b39693d1312a2d"
        },
        "date": 1788244953962,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1888.67,
            "unit": "ms",
            "extra": "min 1834.9ms, stddev 1440.89ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1056.88,
            "unit": "ms",
            "extra": "min 999.29ms, stddev 324.45ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.58,
            "unit": "ms",
            "extra": "min 4.49ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 31.69,
            "unit": "ms",
            "extra": "min 31.21ms, stddev 0.64ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.84,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.4ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 83.87,
            "unit": "ms",
            "extra": "min 82.78ms, stddev 1.42ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 56.13,
            "unit": "ms",
            "extra": "min 55.48ms, stddev 1.37ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1889.11,
            "unit": "ms",
            "extra": "min 1811.19ms, stddev 63.18ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1120.96,
            "unit": "ms",
            "extra": "min 1112.33ms, stddev 91.05ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 878.4,
            "unit": "ms",
            "extra": "min 874.51ms, stddev 2.29ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 878.5,
            "unit": "ms",
            "extra": "min 873.64ms, stddev 2.41ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 965.48,
            "unit": "ms",
            "extra": "min 961.32ms, stddev 2.4ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 869.43,
            "unit": "ms",
            "extra": "min 865.77ms, stddev 2.3ms"
          },
          {
            "name": "whale/asset_search",
            "value": 31.73,
            "unit": "ms",
            "extra": "min 31.4ms, stddev 0.68ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.83,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.02ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.52,
            "unit": "ms",
            "extra": "min 1.44ms, stddev 0.04ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1321.92,
            "unit": "ms",
            "extra": "min 1314.65ms, stddev 5.45ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1577.43,
            "unit": "ms",
            "extra": "min 1472.43ms, stddev 152.41ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "295af7d6c2569cb71f898b6650b39693d1312a2d",
          "message": "Add coinbase as price source (#13013)\n\n* Add coinbase as price source\n\n* Improvements",
          "timestamp": "2026-08-31T13:08:42Z",
          "url": "https://github.com/rotki/rotki/commit/295af7d6c2569cb71f898b6650b39693d1312a2d"
        },
        "date": 1788329986360,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2518.39,
            "unit": "ms",
            "extra": "min 2481.11ms, stddev 1811.95ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1395.03,
            "unit": "ms",
            "extra": "min 1369.92ms, stddev 416.26ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.31,
            "unit": "ms",
            "extra": "min 6.83ms, stddev 0.33ms"
          },
          {
            "name": "small/asset_search",
            "value": 46.96,
            "unit": "ms",
            "extra": "min 45.86ms, stddev 0.61ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.35ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.11ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 119.59,
            "unit": "ms",
            "extra": "min 117.01ms, stddev 1.67ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 75.5,
            "unit": "ms",
            "extra": "min 75.23ms, stddev 1.0ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2518.25,
            "unit": "ms",
            "extra": "min 2466.83ms, stddev 43.06ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1465.86,
            "unit": "ms",
            "extra": "min 1404.18ms, stddev 31.68ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1146.17,
            "unit": "ms",
            "extra": "min 1139.79ms, stddev 3.86ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1147.86,
            "unit": "ms",
            "extra": "min 1137.83ms, stddev 7.42ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1262.94,
            "unit": "ms",
            "extra": "min 1253.45ms, stddev 5.2ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1139.09,
            "unit": "ms",
            "extra": "min 1129.98ms, stddev 5.03ms"
          },
          {
            "name": "whale/asset_search",
            "value": 46.23,
            "unit": "ms",
            "extra": "min 44.18ms, stddev 3.39ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.41,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.38ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.96,
            "unit": "ms",
            "extra": "min 1.83ms, stddev 0.7ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1739.71,
            "unit": "ms",
            "extra": "min 1720.69ms, stddev 8.85ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1895.66,
            "unit": "ms",
            "extra": "min 1886.15ms, stddev 8.24ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "groninge",
            "username": "groninge01",
            "email": "groninge@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "660655051088adf36e7d1558f06ccbe986c0a4a1",
          "message": "Add Beets gauge balances for Sonic (#12914)\n\n* feat: add Sonic as a supported EVM chain\n\nAdd the Sonic chain package (manager, node inquirer, accountant, decoder, wson module) and wire it into the chains aggregator, rotki instance and balance/account tracking. Add SupportedBlockchain.SONIC, its native token S, the Location enum value and all chain/location type tuples.\nThe packaged globaldb is seeded with the Sonic multicall and balance scanner contracts and the S asset so inquirer initialization and asset resolution work.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* fix: restore rotkehlchen.py executable bit\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* feat: add Sonic assets, nodes, indexers and DB location\n\nRegister the S native token and WS wrapped token, chain decimals and wrapped-token mapping, the sonicscan-first indexer order, contract ABI overload, genesis timestamp handling in the tx and earliest-ts paths, the CSV explorer URL, location image, default RPC nodes, the Sonic location row in the user DB schema and the unreleased v52->v53 upgrade step, and seed the packaged globaldb with the Sonic multicall/balance scanner contracts and the S asset.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* feat: generalize Balancer decoders for Beets chains\n\nParameterize the shared Balancer v1/v2/v3 decoders with counterparty, swap counterparty, label and image so non-Balancer-run deployments (Beets on Sonic) can decode through the same machinery with their own counterparties. Add the beets-v2/beets-v3/beets-swap-v3 counterparties, extend the cache/version mappings, branch join ordering on the protocol version instead of the counterparty string, and accept the beets protocols in the pool price paths and protocol cache refresh.\nAlso fix v3 liquidity decoding when the deposit/withdrawal transfer is emitted before the LiquidityAdded/LiquidityRemoved log (BatchRouter), transforming already-decoded events in place with a tolerance for pool exit fees.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* test: cover Sonic chain and Beets v3 decoding\n\nThread the sonic manager/inquirer/accounts fixtures through the test harness, add the Sonic mainnet node helper, extend the chains aggregator, EVM API, db upgrade, types and balancer-utils tests with Sonic, and add live-RPC decoder tests for Beets v3 pool join and exit through the BatchRouter.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* feat: add Sonic to the frontend\n\nAdd Blockchain.SONIC, the sonicscan explorer URLs, the early-integration flag, protocol icons for Sonic, WS and Beets, and update the co-located specs.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* test: cover Beets v3 single-hop swap on Sonic\n\nAdd a live-RPC decoder test for a single-hop Beets v3 swap of stS for wS through the pool, asserting the consolidated trade events carry the beets-v3 counterparty.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* test: cover Beets v2 swap on Sonic\n\nAdd a live-RPC decoder test for a single-hop Beets v2 swap of stS for scUSD through the vault, asserting the consolidated trade events carry the beets-v2 counterparty.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* fix: reuse transfer events in wrapped token decoding\n\nSome wrapped tokens (WS on Sonic) emit an ERC20 Transfer on wrap/unwrap in addition to the Deposit/Withdrawal log. The generic transfer decoder materialized those as plain receive/spend events, duplicating the ones the weth decoder creates. Reuse the existing Transfer-derived event (setting subtype, counterparty, notes and address) instead of creating a duplicate.\nAlso add live-RPC decoder tests for wrapping and unwrapping S to/from WS on Sonic.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* test: cover Beets v2 join and exit on Sonic\n\nAdd live-RPC decoder tests for a Beets v2 pool join (three tokens) and exit (four tokens) through the vault, asserting the deposit/receive and return/withdraw events carry the beets-v2 counterparty.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* fix: satisfy mypy on generalized Balancer decoders\n\nWiden the protocol parameter of query_balancer_data to str, type the cache mapping with the pool cache Literal, keep counterparties() a staticmethod in the v2/v3 common decoders (with the Sonic modules overriding it for the Beets label/icon), and checksum the Sonic archive check address.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* test: assert Beets cache mappings and counterparties\n\nCover the previously-untested contracts: the beets-v2/beets-v3 cache-type and protocol-version mappings, and the Beets label/icon surfaced by the Sonic v2/v3 decoder counterparties.\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* chore: note BalanceScanner gap in Sonic constants\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* fix: use official Sonic/Beets/WS logos and rename wson to ws\n\nReplace invented placeholder SVGs with the real brand assets:\n- beets.svg: official Beets mark from brand.beets.fi\n- sonic.svg: official Sonic logo\n- ws.svg: official Wrapped Sonic logo\nRename the wS counterparty from wson to ws (module, CPT_WS, decoder, tests).\n\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* feat: add Beets gauge balances, Beefy decoder, and Sonic token listings\n\n- Add BeetsBalances/BeetsV2Balances/BeetsV3Balances extending ProtocolWithGauges\n  to query gauge deposits via multicall balanceOf on Sonic\n- Register BeetsV2Balances and BeetsV3Balances in CHAIN_TO_BALANCE_PROTOCOLS for ChainID.SONIC\n- Add beets-v2 and beets-v3 to PROTOCOLS_WITH_BALANCES literal\n- Add Sonic Beefy zap contract (0x03C2E2e84031d913d45B1F5b5dDC8E50Fcb28652)\n- Remove unnecessary get_multi_balance override from SonicInquirer\n- Remove incorrect comment about BalanceScanner not being deployed on Sonic\n- Add 139 Sonic tokens to global.db with name/symbol/decimals queried from chain\n- Add CoinGecko mappings for 19 Sonic tokens listed on CoinGecko\n\nCloses #12911\\n\\nCo-Authored-By: Empryo <noreply@empryo.com>\n\n* fix(sonic): resolve lint errors in beets balances and node inquirer\n\nFix undefined names ChecksumEvmAddress and FVal in node_inquirer, wrap\nover-long lines in balancer balances, and remove trailing newline in\nconstants.\n\n* fix(sonic): repair beets-related test failures\n\nMove the Sonic location to its dedicated v53->v54 upgrade instead of\nappending it to v52->v53, add Sonic to the BALANCER_V2 protocol cache\nchains, exclude the BeetsBalances base class from the balance-class\nusage check, and add deferred annotations to db/updates.py to fix a\nlatent Sequence/Callable NameError on Python 3.14.\n\n* revert(beefy): drop Sonic zap address\n\nBeets has no LPs on Beefy, so the Sonic entry in SUPPORTED_BEEFY_CHAINS\nis not needed.\n\n* refactor(sonic): rename balancer module to beets\n\nRename chain/sonic/modules/balancer to beets and the decoder classes to\nBeetsv2Decoder/Beetsv3Decoder so the protocol is easier to find when\nsearching the code.\n\n* refactor(balancer): type counterparty with BalancerCounterparty literal\n\nAdd a BalancerCounterparty literal covering the balancer and beets\ncounterparties and use it for the mappings and decoder parameters,\nremoving the type: ignore in the beets balances. Also rename\nself.version to self.implementation_version and derive protocol_label\nfrom the counterparty.\n\n* fix(balancer): derive event notes from the counterparty\n\nPool join/exit and swap notes used a hardcoded 'Balancer v2/v3' label,\nso Beets events on Sonic were labeled as Balancer. Build the notes from\nprotocol_label, which is derived from the counterparty, and update the\nbeets test expectations.\n\n* refactor(balancer): use scientific notation for liquidity tolerance\n\nMove the liquidity event amount matching tolerance to a named constant\nin v3/constants.py and express it in scientific notation.\n\n* style(balancer): fix lint issues in notes and tolerance changes\n\n* docs(changelog): add Beets Sonic support entry\n\n* test(sonic): add VCR test for Beets gauge balances\n\nQuery gauge balances for an address with positions staked in both a\nBeets v2 and v3 gauge on Sonic. The gauges and pools are seeded into\nthe globaldb cache since the test environment does not query the\nremote pool listings. Also allow the beets counterparties to load the\nbalancer cache in tests.\n\n---------\n\nCo-authored-by: Empryo <noreply@empryo.com>",
          "timestamp": "2026-09-02T13:49:41Z",
          "url": "https://github.com/rotki/rotki/commit/660655051088adf36e7d1558f06ccbe986c0a4a1"
        },
        "date": 1788416536362,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2400.44,
            "unit": "ms",
            "extra": "min 2357.11ms, stddev 1594.44ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1337.32,
            "unit": "ms",
            "extra": "min 1294.49ms, stddev 467.07ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.27,
            "unit": "ms",
            "extra": "min 6.13ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 39.42,
            "unit": "ms",
            "extra": "min 39.01ms, stddev 0.62ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.2ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.01,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 122,
            "unit": "ms",
            "extra": "min 120.53ms, stddev 1.27ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.06,
            "unit": "ms",
            "extra": "min 79.6ms, stddev 0.83ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2356.41,
            "unit": "ms",
            "extra": "min 2348.49ms, stddev 27.7ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1367.88,
            "unit": "ms",
            "extra": "min 1363.3ms, stddev 16.59ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1028.68,
            "unit": "ms",
            "extra": "min 1026.24ms, stddev 1.8ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1027.33,
            "unit": "ms",
            "extra": "min 1026.73ms, stddev 0.94ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1135.48,
            "unit": "ms",
            "extra": "min 1132.6ms, stddev 2.52ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1020.49,
            "unit": "ms",
            "extra": "min 1017.62ms, stddev 2.34ms"
          },
          {
            "name": "whale/asset_search",
            "value": 39.63,
            "unit": "ms",
            "extra": "min 38.96ms, stddev 0.54ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.32,
            "unit": "ms",
            "extra": "min 2.24ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1614.6,
            "unit": "ms",
            "extra": "min 1613.03ms, stddev 1.5ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1740.77,
            "unit": "ms",
            "extra": "min 1737.3ms, stddev 2.11ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "patcito",
            "username": "patcito",
            "email": "patcito@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6552ba786bf91ae1c93d5fbfdf0e8138054445e9",
          "message": "Flying Tulip integration (#12898)\n\n* Add Flying Tulip decoders and balances\n\nDecode ftUSD mint/redeem, sftUSD staking and FT reward claims, lending\nmarket deposits/withdrawals/borrows/repayments and ftPUT invest/divest/\nwithdraw on Ethereum. Expose open lending collateral and debt plus\nclaimable staking rewards through the protocol balances interface.\n\n* Register Flying Tulip decoders and balances\n\nHook the three decoders into the shared EVM decoder, add the balance\nclasses to the Ethereum protocol-balances registry, ship the protocol\nicon and note the integration in the changelog.\n\n* Test ftUSD mint/redeem and sftUSD staking decoding\n\n* Rework lend decoding as a post-decoding rule\n\nRelayed (session) lending transactions place the wallet transfer after\nthe positions manager event and deduct the relayer fee from it in-flight,\nso decoding moved to a post-decoding rule that reconciles each event\nagainst the actual transfer and decodes the difference as a fee.\n\n* Test ftPUT invest/divest/withdraw decoding\n\n* Test Flying Tulip lend decoding and balances\n\nCover direct and session-relayed lend flows including the relayer fee\nreconciliation, and add offline balance tests for lending collateral,\ndebt and claimable staking rewards.\n\n* Deduplicate shared event topic constants\n\nPromote the Deposit(address,address,uint256) topic to the shared EVM\nconstants (velodrome previously defined it as GAUGE_DEPOSIT_V2) and reuse\nthe existing UNSTAKE_TOPIC bytes for the ftPUT Withdraw event, keeping\nthe duplicate-constants lint clean.\n\n* Use lazy formatting in decoder log call\n\n* Harden event matching and decode payout-side fees\n\nTie the staking relayer-fee split to its vault deposit and the transfer\ninto the vault, decode the fee deducted from unstake payouts and reward\nclaims by grossing the payout up from the RelayerFeePaid log, fold full-\nrepayment refunds into the lend fee split, restrict inexact matches to\nrelayed transfers through the meta-action entry points, disambiguate\nmulti-event and multi-account transactions, attribute on-behalf deposits\nto the position owner, and run the lend post-decoding rule after the\ncommon priority-0 rules so appended fee events do not preempt them.\n\n* Tighten fee pairing and ambiguity guards\n\nPair payout-side relayer fees with the nearest preceding fee log so\nmultiple payouts in one transaction each get their own fee, restrict the\nlend fee/refund inference to tokens with a single positions manager\nevent in the transaction, fold zero-fee refunds completely, note the\nbeneficiary on repayments made for another account, and drop the\nreward-claim fallback that decoded the net amount without its fee.\n\n* Bound payout fee pairing between vault actions\n\nA payout without its own RelayerFeePaid log could inherit the fee log of\nan earlier payout of the same user and token in the same transaction.\nDisqualify a fee log when another vault deposit, withdrawal or claim sits\nbetween it and the payout being decoded.\n\n* Require protocol counterparties when matching transfers\n\nTransfers are now only claimed by a protocol event when their\ncounterparty is a known protocol contract: the positions manager, the\nmeta-action entry points or the per-asset yield wrappers for lending\n(the wrappers also trigger the post-decoding rule for transactions\nrouted through unknown entry points such as a Safe), and the put\nmanager, the reported investor or the collateral wrappers for ftPUT.\nThis prevents an unrelated equal-amount transfer in the same transaction\nfrom being relabeled, and decodes investments funded through the ftPUT\ninvesting proxy, where the proxy appears as the investor and the user's\ntransfer goes to the proxy.\n\n* Constrain ftUSD matching to protocol counterparties\n\nMint/redeem legs must transfer to or from the MintAndRedeem contract or\none of its collateral wrappers, vault deposits to the vault itself, the\nunstake share burn to the zero address, unstake payouts from the vault\nor a wrapper, and reward claims from the vault. An unrelated\nequal-amount transfer in the same transaction can no longer be claimed\nby an ftUSD or staking event.\n\n* Decode circuit breaker queue and leverage fills\n\nRate-limited ftUSD payouts are queued on CircuitBreakerV2 and paid out\nin a later transaction: the request leg now decodes with a queued-payout\nnote (mint/redeem spends become protocol deposits, unstake share burns\nkeep their return label instead of half-decoding) and the later release\ndecodes as a withdrawal from the circuit breaker queue.\n\nLeverage RFQ engine fills decode into informational entries that\nattribute opens, closes and collateral swaps to Flying Tulip and seed\nbalance discovery for users whose position exists purely inside the\npositions manager. Staking reward balances are also discovered through\nreceived vault shares, put investments accept any tracked funder\n(covering proxy invests for another recipient), and unmatched protocol\nevents are logged.\n\n* Note the relayer fee of queued relayed unstakes\n\nA relayed unstake whose payout the circuit breaker queues pays the\nrelayer fee before queueing, so the fee never touches the wallet in\neither transaction of the lifecycle. Record it in the share-return note\ninstead of as a fee event, keeping the decoded events equal to the\nactual transfers.\n\n* Support the lending market on Binance Smart Chain\n\n* Decode the ftPUT position NFT as the wrapped position it is\n\nInvesting hands over collateral and gets an ERC-721 whose token id is the\nposition id, so decode the pair the way the rest of rotki decodes an NFT\nposition receipt: deposit for wrapped plus receive wrapped going in,\nreturn wrapped plus redeem wrapped coming out. The wrapped subtypes are\nonly used when the NFT leg is actually there, and the NFT is decoded even\nwhen the collateral came from a wallet nobody tracks.\n\n* Keep a deposit made for someone else on the payer's wallet\n\nAttributing the transfer to the beneficiary debited a wallet the funds\nnever left. The payer keeps it, with the position owner in the notes and\nin extra_data, and the owner gets an informational entry of their own to\nseed balance discovery. That entry is decoded from the positions manager\nlog rather than in the post-decoding rule, because a payer nobody tracks\nleaves no wallet transfer for the rule to run on.\n\nTransfers already claimed by an event are keyed by sequence index rather\nthan by the object id, which is the same identity the framework itself\nuses while decoding, before any of these events has a database id.\n\n* Ask each Flying Tulip market only about its own users\n\nEvery product shares one counterparty, so discovering positions by it\nalone sent ftPUT investors and ftUSD stakers into the lending multicalls\nand, once an ftPUT investment became a deposit for a wrapped token, put\ninvestors into the staking vault's reward query too. Both discoveries now\nfilter by the addresses of the deployment they belong to.\n\nThe contracts they call are built where they are used, so a user without\na position in a market does not carry its ABI around for the session.\n\n* Decode the relayer fee of a queued unstake as a fee\n\nA note is invisible to accounting. The relayer is paid out of the\nwithdrawal before the rest of it is queued, so that part of the payout is\nsettled in this transaction: decode it and the fee it pays, which nets to\nnothing in the wallet and leaves the expense where accounting can see it,\nthe same economics an immediate relayed payout gets from grossing its\ntransfer up. The circuit breaker still pays out the queued remainder in\nits own transaction, so nothing is counted twice.\n\n* Find lending deposits made for someone else\n\ndepositFor credits the beneficiary while the tokens leave the payer's wallet, so\na beneficiary whose payer is untracked appears only in the log topic and their\ntransaction is never imported by the per address query. With no transaction\nthere is no event, and the position stays out of the balances too.\n\nA daily scan reads the positions manager's DepositFor logs on each chain that\nhas a deployment, imports the transactions of tracked beneficiaries and maps\nthem to the beneficiary, which also flags an already imported transaction for\nre-decoding. Progress is kept per address so an account added later is\nbackfilled from the deployment block, and it stops short of the chain tip so\nblocks an indexer may not have yet are read again.\n\n* Adjustments over tulip\n\n* Some more improvements\n\n---------\n\nCo-authored-by: Yabir Benchakhtir <git@yabirgb.com>",
          "timestamp": "2026-09-03T14:28:24Z",
          "url": "https://github.com/rotki/rotki/commit/6552ba786bf91ae1c93d5fbfdf0e8138054445e9"
        },
        "date": 1788503211356,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2405.66,
            "unit": "ms",
            "extra": "min 2355.36ms, stddev 1653.39ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1464.5,
            "unit": "ms",
            "extra": "min 1347.09ms, stddev 391.49ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.42,
            "unit": "ms",
            "extra": "min 6.17ms, stddev 0.2ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.17,
            "unit": "ms",
            "extra": "min 39.82ms, stddev 0.29ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.44,
            "unit": "ms",
            "extra": "min 2.43ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.25,
            "unit": "ms",
            "extra": "min 122.22ms, stddev 0.75ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 83.13,
            "unit": "ms",
            "extra": "min 81.57ms, stddev 0.71ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2406.89,
            "unit": "ms",
            "extra": "min 2355.07ms, stddev 25.64ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1420.88,
            "unit": "ms",
            "extra": "min 1365.88ms, stddev 29.52ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1047.52,
            "unit": "ms",
            "extra": "min 1042.88ms, stddev 2.92ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1044.78,
            "unit": "ms",
            "extra": "min 1043.59ms, stddev 2.93ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1156.04,
            "unit": "ms",
            "extra": "min 1152.21ms, stddev 5.5ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1038.34,
            "unit": "ms",
            "extra": "min 1033.86ms, stddev 2.4ms"
          },
          {
            "name": "whale/asset_search",
            "value": 40.55,
            "unit": "ms",
            "extra": "min 40.08ms, stddev 0.26ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.4,
            "unit": "ms",
            "extra": "min 2.24ms, stddev 0.13ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1630.51,
            "unit": "ms",
            "extra": "min 1628.22ms, stddev 7.03ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1786.67,
            "unit": "ms",
            "extra": "min 1781.78ms, stddev 4.19ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "abf7b9cc5251d2290b3afdd2dfddcea2580f9cff",
          "message": "Add 1inch Liquidity Protocol pool decoder (#13047)\n\nDeposits to and withdrawals from the Mooniswap and 1inch Liquidity\nProtocol pools are decoded. The pools are found through a transfer\nenricher that matches mints and burns of a token whose contract also\nemitted a Deposited or Withdrawn log, so no pool list and no per-log\nrule is needed. Closes #1981",
          "timestamp": "2026-09-04T16:19:00Z",
          "url": "https://github.com/rotki/rotki/commit/abf7b9cc5251d2290b3afdd2dfddcea2580f9cff"
        },
        "date": 1788588891510,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2457.96,
            "unit": "ms",
            "extra": "min 2405.56ms, stddev 1678.78ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1349.56,
            "unit": "ms",
            "extra": "min 1310.36ms, stddev 428.39ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.44,
            "unit": "ms",
            "extra": "min 6.26ms, stddev 0.12ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.43,
            "unit": "ms",
            "extra": "min 40.15ms, stddev 0.36ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.39,
            "unit": "ms",
            "extra": "min 2.33ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 125.21,
            "unit": "ms",
            "extra": "min 124.2ms, stddev 1.12ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 83.33,
            "unit": "ms",
            "extra": "min 82.6ms, stddev 0.49ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2467.31,
            "unit": "ms",
            "extra": "min 2406.35ms, stddev 40.42ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1399.27,
            "unit": "ms",
            "extra": "min 1375.53ms, stddev 22.93ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1047.9,
            "unit": "ms",
            "extra": "min 1045.13ms, stddev 4.32ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1046.13,
            "unit": "ms",
            "extra": "min 1045.8ms, stddev 4.41ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1153.4,
            "unit": "ms",
            "extra": "min 1152.55ms, stddev 4.89ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1038.81,
            "unit": "ms",
            "extra": "min 1034.85ms, stddev 2.62ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41,
            "unit": "ms",
            "extra": "min 40.47ms, stddev 0.75ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.41,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1641.4,
            "unit": "ms",
            "extra": "min 1634.35ms, stddev 5.7ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1781.32,
            "unit": "ms",
            "extra": "min 1775.07ms, stddev 4.92ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "364a007917cdb10cb7f4c6b9e25c5c9b45780c56",
          "message": "Use balance scanner for Robinhood native balances\n\nThe rotki balance scanner is now deployed on Robinhood Chain at the\nusual address, so drop the Multicall3 getEthBalance override in\nRobinhoodInquirer and let the base class contract_scan path handle\nnative balances like every other chain. The contract_data row for\nchain 4663 was already seeded in the packaged global DB.\n\nRename test_native_balances_via_multicall to\ntest_native_balances_via_scanner to reflect the new path.",
          "timestamp": "2026-09-05T14:20:35Z",
          "url": "https://github.com/rotki/rotki/commit/364a007917cdb10cb7f4c6b9e25c5c9b45780c56"
        },
        "date": 1788676082877,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2465.26,
            "unit": "ms",
            "extra": "min 2456.89ms, stddev 1740.54ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1371.79,
            "unit": "ms",
            "extra": "min 1341.47ms, stddev 414.02ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.65,
            "unit": "ms",
            "extra": "min 6.28ms, stddev 0.17ms"
          },
          {
            "name": "small/asset_search",
            "value": 42.54,
            "unit": "ms",
            "extra": "min 40.23ms, stddev 1.58ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.42ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 2.0ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.82,
            "unit": "ms",
            "extra": "min 124.38ms, stddev 3.02ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.56,
            "unit": "ms",
            "extra": "min 82.92ms, stddev 31.77ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2516.38,
            "unit": "ms",
            "extra": "min 2462.54ms, stddev 37.67ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1466.61,
            "unit": "ms",
            "extra": "min 1385.84ms, stddev 41.78ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1051.86,
            "unit": "ms",
            "extra": "min 1049.34ms, stddev 2.56ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1054.28,
            "unit": "ms",
            "extra": "min 1047.79ms, stddev 4.69ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1162.42,
            "unit": "ms",
            "extra": "min 1153.73ms, stddev 4.24ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1041.17,
            "unit": "ms",
            "extra": "min 1040.06ms, stddev 1.83ms"
          },
          {
            "name": "whale/asset_search",
            "value": 42.42,
            "unit": "ms",
            "extra": "min 41.14ms, stddev 2.07ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.6,
            "unit": "ms",
            "extra": "min 2.47ms, stddev 0.15ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.19ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1642.75,
            "unit": "ms",
            "extra": "min 1636.88ms, stddev 9.91ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1791.74,
            "unit": "ms",
            "extra": "min 1771.1ms, stddev 22.22ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "364a007917cdb10cb7f4c6b9e25c5c9b45780c56",
          "message": "Use balance scanner for Robinhood native balances\n\nThe rotki balance scanner is now deployed on Robinhood Chain at the\nusual address, so drop the Multicall3 getEthBalance override in\nRobinhoodInquirer and let the base class contract_scan path handle\nnative balances like every other chain. The contract_data row for\nchain 4663 was already seeded in the packaged global DB.\n\nRename test_native_balances_via_multicall to\ntest_native_balances_via_scanner to reflect the new path.",
          "timestamp": "2026-09-05T14:20:35Z",
          "url": "https://github.com/rotki/rotki/commit/364a007917cdb10cb7f4c6b9e25c5c9b45780c56"
        },
        "date": 1788762895820,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2404.68,
            "unit": "ms",
            "extra": "min 2350.2ms, stddev 1536.19ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1322.23,
            "unit": "ms",
            "extra": "min 1297.08ms, stddev 406.99ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.36,
            "unit": "ms",
            "extra": "min 6.29ms, stddev 0.06ms"
          },
          {
            "name": "small/asset_search",
            "value": 39.57,
            "unit": "ms",
            "extra": "min 39.07ms, stddev 2.52ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.39,
            "unit": "ms",
            "extra": "min 2.34ms, stddev 0.15ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.29,
            "unit": "ms",
            "extra": "min 118.26ms, stddev 1.85ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.35,
            "unit": "ms",
            "extra": "min 80.58ms, stddev 0.45ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2351.05,
            "unit": "ms",
            "extra": "min 2349.9ms, stddev 30.73ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1373.9,
            "unit": "ms",
            "extra": "min 1360.39ms, stddev 16.59ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1024.8,
            "unit": "ms",
            "extra": "min 1018.71ms, stddev 6.64ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1022.73,
            "unit": "ms",
            "extra": "min 1019.99ms, stddev 5.79ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1132.83,
            "unit": "ms",
            "extra": "min 1126.0ms, stddev 5.67ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1015.4,
            "unit": "ms",
            "extra": "min 1011.7ms, stddev 5.53ms"
          },
          {
            "name": "whale/asset_search",
            "value": 39.77,
            "unit": "ms",
            "extra": "min 39.48ms, stddev 0.21ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.25ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.92,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1602.08,
            "unit": "ms",
            "extra": "min 1596.97ms, stddev 2.86ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1737.6,
            "unit": "ms",
            "extra": "min 1729.99ms, stddev 5.09ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dfc5f89b390ff6947e3d47d3cd2b009f3496c688",
          "message": "Add missing entries in changelog (#13067)",
          "timestamp": "2026-09-07T15:40:26Z",
          "url": "https://github.com/rotki/rotki/commit/dfc5f89b390ff6947e3d47d3cd2b009f3496c688"
        },
        "date": 1788848882806,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2367.2,
            "unit": "ms",
            "extra": "min 2352.73ms, stddev 1699.77ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1355.2,
            "unit": "ms",
            "extra": "min 1291.63ms, stddev 438.86ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.03,
            "unit": "ms",
            "extra": "min 5.95ms, stddev 0.06ms"
          },
          {
            "name": "small/asset_search",
            "value": 41.12,
            "unit": "ms",
            "extra": "min 40.84ms, stddev 0.19ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.35,
            "unit": "ms",
            "extra": "min 2.22ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.98,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 108.5,
            "unit": "ms",
            "extra": "min 108.38ms, stddev 0.32ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 72.32,
            "unit": "ms",
            "extra": "min 71.58ms, stddev 0.38ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2354.21,
            "unit": "ms",
            "extra": "min 2301.95ms, stddev 23.39ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1424.57,
            "unit": "ms",
            "extra": "min 1379.52ms, stddev 23.86ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1118.85,
            "unit": "ms",
            "extra": "min 1117.62ms, stddev 0.95ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1120.78,
            "unit": "ms",
            "extra": "min 1117.65ms, stddev 2.15ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1232.85,
            "unit": "ms",
            "extra": "min 1227.04ms, stddev 3.65ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1115.1,
            "unit": "ms",
            "extra": "min 1108.47ms, stddev 5.59ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.41,
            "unit": "ms",
            "extra": "min 41.19ms, stddev 0.47ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 2.2ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.87,
            "unit": "ms",
            "extra": "min 1.84ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1695.12,
            "unit": "ms",
            "extra": "min 1692.1ms, stddev 6.05ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1826.58,
            "unit": "ms",
            "extra": "min 1822.12ms, stddev 4.48ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "d5925914b97acaddfb06a63f85f69920ea3294a4",
          "message": "refactor(frontend): extract the manual balance price lookup\n\nThe lookup prefers a price the user saved before, then the asset\nbeing the main currency itself, then the oracle. A zero oracle price\nis no price at all, and anything unpriced leaves the fields blank so\nthe custom toggle comes on.",
          "timestamp": "2026-09-08T20:02:31Z",
          "url": "https://github.com/rotki/rotki/commit/d5925914b97acaddfb06a63f85f69920ea3294a4"
        },
        "date": 1788935607469,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2409.39,
            "unit": "ms",
            "extra": "min 2353.65ms, stddev 1627.14ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1313.28,
            "unit": "ms",
            "extra": "min 1302.57ms, stddev 420.47ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.54,
            "unit": "ms",
            "extra": "min 6.34ms, stddev 0.18ms"
          },
          {
            "name": "small/asset_search",
            "value": 39.8,
            "unit": "ms",
            "extra": "min 38.98ms, stddev 0.48ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.37,
            "unit": "ms",
            "extra": "min 2.25ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.06,
            "unit": "ms",
            "extra": "min 118.68ms, stddev 1.58ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.97,
            "unit": "ms",
            "extra": "min 80.53ms, stddev 1.31ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2404.41,
            "unit": "ms",
            "extra": "min 2403.04ms, stddev 1.2ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1382.76,
            "unit": "ms",
            "extra": "min 1377.93ms, stddev 22.18ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1037.17,
            "unit": "ms",
            "extra": "min 1034.04ms, stddev 3.63ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1037.63,
            "unit": "ms",
            "extra": "min 1034.08ms, stddev 2.88ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1147.16,
            "unit": "ms",
            "extra": "min 1143.93ms, stddev 2.65ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1027.82,
            "unit": "ms",
            "extra": "min 1025.76ms, stddev 1.65ms"
          },
          {
            "name": "whale/asset_search",
            "value": 40.23,
            "unit": "ms",
            "extra": "min 39.23ms, stddev 0.56ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.33,
            "unit": "ms",
            "extra": "min 2.28ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1614.44,
            "unit": "ms",
            "extra": "min 1606.13ms, stddev 5.88ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1769.35,
            "unit": "ms",
            "extra": "min 1762.9ms, stddev 3.22ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "8df71d390c9da74e2d694ae3a4143c6327b284af",
          "message": "test(frontend): cover the profit currency dropdown\n\nCovers filtering on either the ticker or the translated name, since a\nuser typing what they read has to match too; saving the pick and\nre-reading the prices it changes; and doing neither when the pick is\nalready the current currency.\n\nAlso covers the filter being forgotten when the menu closes, which\notherwise reopens on a list narrowed to one row for no visible reason.",
          "timestamp": "2026-09-09T22:00:40Z",
          "url": "https://github.com/rotki/rotki/commit/8df71d390c9da74e2d694ae3a4143c6327b284af"
        },
        "date": 1789021927349,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2569.08,
            "unit": "ms",
            "extra": "min 2387.66ms, stddev 1600.74ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1329.52,
            "unit": "ms",
            "extra": "min 1310.79ms, stddev 431.67ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.86,
            "unit": "ms",
            "extra": "min 6.64ms, stddev 0.24ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.14,
            "unit": "ms",
            "extra": "min 39.49ms, stddev 0.58ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.44,
            "unit": "ms",
            "extra": "min 2.35ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.23,
            "unit": "ms",
            "extra": "min 121.44ms, stddev 2.52ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.86,
            "unit": "ms",
            "extra": "min 85.64ms, stddev 2.35ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2465.88,
            "unit": "ms",
            "extra": "min 2460.47ms, stddev 32.59ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1446.37,
            "unit": "ms",
            "extra": "min 1390.6ms, stddev 40.28ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1050,
            "unit": "ms",
            "extra": "min 1040.31ms, stddev 4.75ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1048.39,
            "unit": "ms",
            "extra": "min 1042.97ms, stddev 3.38ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1160.14,
            "unit": "ms",
            "extra": "min 1150.72ms, stddev 6.8ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1042.92,
            "unit": "ms",
            "extra": "min 1037.65ms, stddev 5.05ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.69,
            "unit": "ms",
            "extra": "min 39.97ms, stddev 0.95ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.52,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.11ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1648.57,
            "unit": "ms",
            "extra": "min 1640.9ms, stddev 8.55ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1803.84,
            "unit": "ms",
            "extra": "min 1798.51ms, stddev 27.33ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "8e229180f75e294060947fd0faa3e8e092a77186",
          "message": "fix(frontend): explain a table whose fetch failed\n\nA failed table read leaves the collection empty, so every server table rendered\nthe same \"No data available\" whether the backend was unreachable or the user\ngenuinely had no rows. Since the notification for those reads was reclassified\nto NORMAL it no longer pops either, so nothing on screen said anything.\n\nuseTableData already returned the failure, and none of the 28 useServerTable\nconsumers rendered it. useTableEmptyState turns it into the table's own empty\ntext: the reason in place of \"No data available\".\n\nuseServerTable provides the failure and the leaf injects it, following the\npattern use-history-events-selection-context already uses, rather than\nthreading a prop through every wrapper between the two. A leaf that owns its\nown fetch cannot inject what it provided itself, so it passes the error in.",
          "timestamp": "2026-09-10T14:49:31Z",
          "url": "https://github.com/rotki/rotki/commit/8e229180f75e294060947fd0faa3e8e092a77186"
        },
        "date": 1789108492400,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2396.56,
            "unit": "ms",
            "extra": "min 2353.99ms, stddev 1723.78ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1343.67,
            "unit": "ms",
            "extra": "min 1309.11ms, stddev 441.28ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.3,
            "unit": "ms",
            "extra": "min 6.15ms, stddev 0.15ms"
          },
          {
            "name": "small/asset_search",
            "value": 41.35,
            "unit": "ms",
            "extra": "min 41.06ms, stddev 2.67ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.33,
            "unit": "ms",
            "extra": "min 2.18ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.84ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 110.62,
            "unit": "ms",
            "extra": "min 109.96ms, stddev 8.36ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 74.83,
            "unit": "ms",
            "extra": "min 73.76ms, stddev 0.76ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2405.83,
            "unit": "ms",
            "extra": "min 2359.26ms, stddev 23.56ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1435.19,
            "unit": "ms",
            "extra": "min 1378.04ms, stddev 34.48ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1025.71,
            "unit": "ms",
            "extra": "min 1022.48ms, stddev 4.86ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1027.6,
            "unit": "ms",
            "extra": "min 1023.83ms, stddev 1.95ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1139.47,
            "unit": "ms",
            "extra": "min 1134.52ms, stddev 2.5ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1018.5,
            "unit": "ms",
            "extra": "min 1016.04ms, stddev 2.41ms"
          },
          {
            "name": "whale/asset_search",
            "value": 42.07,
            "unit": "ms",
            "extra": "min 41.59ms, stddev 1.11ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.46,
            "unit": "ms",
            "extra": "min 2.3ms, stddev 0.13ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.84ms, stddev 0.12ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1558.41,
            "unit": "ms",
            "extra": "min 1557.92ms, stddev 2.13ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1741.58,
            "unit": "ms",
            "extra": "min 1730.87ms, stddev 13.94ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "fe32b325fd77f54d718864446d5a32150fc5a979",
          "message": "test(frontend): cover the sync rollup from the ledger\n\nThe 15 cases pinning `phase`, `overallProgress` and `isActive` stuffed the\nfour websocket status stores; the values now come from the orchestrator, so\nthe fixture submits a refresh the way history-sync.flow.ts declares one --\numbrella, a chain per entry, an account beneath each chain, each account\nnaming how it ends.\n\nWhat the rewrite let the tests say that they could not before:\n\n- a decode is one leaf among the accounts, not a weighted third of the bar.\n  Under the 50/30/20 split one cancelled decode moved the bar as much as\n  every account on a ten-account chain.\n- every account weighs the same whichever chain it sits on.\n- the chain and umbrella rows are not units of work, so the bar cannot\n  double-count a chain once for itself and once per account.\n- disabled chains are not re-filtered here. They never reach the ledger:\n  getAccountsByChainType filters at the funnel every account getter reads\n  through, so the exclusion happens while the refresh scope resolves.\n  Re-filtering would be a second implementation of one rule, free to\n  disagree with the first.\n\nTwo negative controls, both restored: counting parents alongside leaves\nfails the four cases that pin the unit of work, and reading liveness as\n\"the model is non-empty\" fails the six that pin settlement -- the trap that\nregressed NotificationIndicator, since settled activities stay in the model.",
          "timestamp": "2026-09-11T12:44:17Z",
          "url": "https://github.com/rotki/rotki/commit/fe32b325fd77f54d718864446d5a32150fc5a979"
        },
        "date": 1789194083336,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2461.42,
            "unit": "ms",
            "extra": "min 2408.73ms, stddev 1697.14ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1371.99,
            "unit": "ms",
            "extra": "min 1363.44ms, stddev 437.88ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.75,
            "unit": "ms",
            "extra": "min 6.5ms, stddev 0.17ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.53,
            "unit": "ms",
            "extra": "min 39.91ms, stddev 0.85ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.32,
            "unit": "ms",
            "extra": "min 2.27ms, stddev 0.2ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.96,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.56,
            "unit": "ms",
            "extra": "min 123.78ms, stddev 0.8ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.42,
            "unit": "ms",
            "extra": "min 87.19ms, stddev 0.64ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2413.05,
            "unit": "ms",
            "extra": "min 2410.24ms, stddev 21.49ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1403.36,
            "unit": "ms",
            "extra": "min 1388.29ms, stddev 27.47ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 971.68,
            "unit": "ms",
            "extra": "min 967.18ms, stddev 2.39ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 971.81,
            "unit": "ms",
            "extra": "min 966.37ms, stddev 2.46ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1077.5,
            "unit": "ms",
            "extra": "min 1071.83ms, stddev 2.87ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 962.6,
            "unit": "ms",
            "extra": "min 961.18ms, stddev 2.05ms"
          },
          {
            "name": "whale/asset_search",
            "value": 40.88,
            "unit": "ms",
            "extra": "min 40.43ms, stddev 1.04ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.36ms, stddev 0.13ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1513.93,
            "unit": "ms",
            "extra": "min 1511.13ms, stddev 4.3ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1700.22,
            "unit": "ms",
            "extra": "min 1699.02ms, stddev 3.96ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "fe32b325fd77f54d718864446d5a32150fc5a979",
          "message": "test(frontend): cover the sync rollup from the ledger\n\nThe 15 cases pinning `phase`, `overallProgress` and `isActive` stuffed the\nfour websocket status stores; the values now come from the orchestrator, so\nthe fixture submits a refresh the way history-sync.flow.ts declares one --\numbrella, a chain per entry, an account beneath each chain, each account\nnaming how it ends.\n\nWhat the rewrite let the tests say that they could not before:\n\n- a decode is one leaf among the accounts, not a weighted third of the bar.\n  Under the 50/30/20 split one cancelled decode moved the bar as much as\n  every account on a ten-account chain.\n- every account weighs the same whichever chain it sits on.\n- the chain and umbrella rows are not units of work, so the bar cannot\n  double-count a chain once for itself and once per account.\n- disabled chains are not re-filtered here. They never reach the ledger:\n  getAccountsByChainType filters at the funnel every account getter reads\n  through, so the exclusion happens while the refresh scope resolves.\n  Re-filtering would be a second implementation of one rule, free to\n  disagree with the first.\n\nTwo negative controls, both restored: counting parents alongside leaves\nfails the four cases that pin the unit of work, and reading liveness as\n\"the model is non-empty\" fails the six that pin settlement -- the trap that\nregressed NotificationIndicator, since settled activities stay in the model.",
          "timestamp": "2026-09-11T12:44:17Z",
          "url": "https://github.com/rotki/rotki/commit/fe32b325fd77f54d718864446d5a32150fc5a979"
        },
        "date": 1789281729018,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2457.47,
            "unit": "ms",
            "extra": "min 2408.39ms, stddev 1647.89ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1374.68,
            "unit": "ms",
            "extra": "min 1327.12ms, stddev 402.21ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.82,
            "unit": "ms",
            "extra": "min 6.63ms, stddev 0.14ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.75,
            "unit": "ms",
            "extra": "min 40.56ms, stddev 0.13ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.3ms, stddev 0.15ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.13,
            "unit": "ms",
            "extra": "min 122.29ms, stddev 2.36ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.66,
            "unit": "ms",
            "extra": "min 85.68ms, stddev 2.07ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2406.24,
            "unit": "ms",
            "extra": "min 2403.19ms, stddev 31.22ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1420.38,
            "unit": "ms",
            "extra": "min 1395.36ms, stddev 35.01ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 949.84,
            "unit": "ms",
            "extra": "min 948.82ms, stddev 2.05ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 949.47,
            "unit": "ms",
            "extra": "min 949.09ms, stddev 1.31ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1059.32,
            "unit": "ms",
            "extra": "min 1058.69ms, stddev 0.91ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 942.86,
            "unit": "ms",
            "extra": "min 941.88ms, stddev 0.81ms"
          },
          {
            "name": "whale/asset_search",
            "value": 40.64,
            "unit": "ms",
            "extra": "min 39.85ms, stddev 0.38ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.4,
            "unit": "ms",
            "extra": "min 2.26ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1503.06,
            "unit": "ms",
            "extra": "min 1499.63ms, stddev 3.85ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1685.34,
            "unit": "ms",
            "extra": "min 1680.17ms, stddev 6.56ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "fe32b325fd77f54d718864446d5a32150fc5a979",
          "message": "test(frontend): cover the sync rollup from the ledger\n\nThe 15 cases pinning `phase`, `overallProgress` and `isActive` stuffed the\nfour websocket status stores; the values now come from the orchestrator, so\nthe fixture submits a refresh the way history-sync.flow.ts declares one --\numbrella, a chain per entry, an account beneath each chain, each account\nnaming how it ends.\n\nWhat the rewrite let the tests say that they could not before:\n\n- a decode is one leaf among the accounts, not a weighted third of the bar.\n  Under the 50/30/20 split one cancelled decode moved the bar as much as\n  every account on a ten-account chain.\n- every account weighs the same whichever chain it sits on.\n- the chain and umbrella rows are not units of work, so the bar cannot\n  double-count a chain once for itself and once per account.\n- disabled chains are not re-filtered here. They never reach the ledger:\n  getAccountsByChainType filters at the funnel every account getter reads\n  through, so the exclusion happens while the refresh scope resolves.\n  Re-filtering would be a second implementation of one rule, free to\n  disagree with the first.\n\nTwo negative controls, both restored: counting parents alongside leaves\nfails the four cases that pin the unit of work, and reading liveness as\n\"the model is non-empty\" fails the six that pin settlement -- the trap that\nregressed NotificationIndicator, since settled activities stay in the model.",
          "timestamp": "2026-09-11T12:44:17Z",
          "url": "https://github.com/rotki/rotki/commit/fe32b325fd77f54d718864446d5a32150fc5a979"
        },
        "date": 1789368813083,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1579.38,
            "unit": "ms",
            "extra": "min 1526.43ms, stddev 1065.66ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1096.06,
            "unit": "ms",
            "extra": "min 957.42ms, stddev 258.64ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.64,
            "unit": "ms",
            "extra": "min 4.53ms, stddev 0.07ms"
          },
          {
            "name": "small/asset_search",
            "value": 27.04,
            "unit": "ms",
            "extra": "min 26.71ms, stddev 0.22ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.78,
            "unit": "ms",
            "extra": "min 1.69ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.49,
            "unit": "ms",
            "extra": "min 1.36ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 73.14,
            "unit": "ms",
            "extra": "min 70.22ms, stddev 5.79ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 53.06,
            "unit": "ms",
            "extra": "min 50.26ms, stddev 30.42ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1712.74,
            "unit": "ms",
            "extra": "min 1578.69ms, stddev 98.56ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1046.25,
            "unit": "ms",
            "extra": "min 1012.31ms, stddev 201.55ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 704.1,
            "unit": "ms",
            "extra": "min 700.22ms, stddev 2.8ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 705.19,
            "unit": "ms",
            "extra": "min 693.74ms, stddev 5.64ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 783.68,
            "unit": "ms",
            "extra": "min 773.24ms, stddev 5.14ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 700.82,
            "unit": "ms",
            "extra": "min 690.77ms, stddev 4.9ms"
          },
          {
            "name": "whale/asset_search",
            "value": 27.5,
            "unit": "ms",
            "extra": "min 27.28ms, stddev 0.25ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.9,
            "unit": "ms",
            "extra": "min 1.69ms, stddev 0.12ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.48,
            "unit": "ms",
            "extra": "min 1.39ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1061.17,
            "unit": "ms",
            "extra": "min 1055.11ms, stddev 6.74ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1418.09,
            "unit": "ms",
            "extra": "min 1414.21ms, stddev 139.09ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "d31fe62d0201d06ff1a8d79f7210a980f8b82c9b",
          "message": "fix(frontend): honour scramble multipliers below 1\n\nA multiplier between 0 and 1 had 1 added to it before use, so 0.5\nscrambled as 1.5 and every value below 1 was silently replaced.\n\nnormalizeScrambleMultiplier now uses any positive finite multiplier as\ngiven and falls back to 1 only for 0, negative or non-finite values,\nwhich still keeps a scrambled amount from collapsing to zero or\nflipping sign. The unreleased changelog entry from the original\nbounding change is corrected to match.",
          "timestamp": "2026-09-14T15:19:11Z",
          "url": "https://github.com/rotki/rotki/commit/d31fe62d0201d06ff1a8d79f7210a980f8b82c9b"
        },
        "date": 1789454182296,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2409.92,
            "unit": "ms",
            "extra": "min 2357.13ms, stddev 1707.79ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1407.43,
            "unit": "ms",
            "extra": "min 1358.48ms, stddev 454.31ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.56,
            "unit": "ms",
            "extra": "min 6.47ms, stddev 0.18ms"
          },
          {
            "name": "small/asset_search",
            "value": 42.46,
            "unit": "ms",
            "extra": "min 41.82ms, stddev 0.46ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.39,
            "unit": "ms",
            "extra": "min 2.2ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 111.63,
            "unit": "ms",
            "extra": "min 110.99ms, stddev 1.11ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 76.07,
            "unit": "ms",
            "extra": "min 74.83ms, stddev 0.94ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2407.99,
            "unit": "ms",
            "extra": "min 2357.99ms, stddev 37.2ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1485.8,
            "unit": "ms",
            "extra": "min 1454.68ms, stddev 21.69ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1034.71,
            "unit": "ms",
            "extra": "min 1031.44ms, stddev 8.03ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1038.88,
            "unit": "ms",
            "extra": "min 1031.71ms, stddev 4.22ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1142.14,
            "unit": "ms",
            "extra": "min 1135.92ms, stddev 5.48ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1020.62,
            "unit": "ms",
            "extra": "min 1015.82ms, stddev 3.72ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.68,
            "unit": "ms",
            "extra": "min 41.65ms, stddev 0.48ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.45,
            "unit": "ms",
            "extra": "min 2.36ms, stddev 0.09ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.83ms, stddev 0.13ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1562.18,
            "unit": "ms",
            "extra": "min 1560.73ms, stddev 3.93ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1745.02,
            "unit": "ms",
            "extra": "min 1720.03ms, stddev 12.74ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "b5c98a2c08eb913a21a03da71049f303aab442d9",
          "message": "feat(frontend): move background tasks into a dock\n\nBackground work leaves the notification drawer for a pill anchored in\nthe bottom-right corner, which opens the task tree above it.\n\n- TaskDock: the pill names the primary job with its count and \"+N more\",\n  says \"Queued\" while nothing has started, and never opens onto an\n  empty panel\n- AppCore mounts the dock, and the scroll-to-top button moves up while\n  the dock is visible so the two stack instead of overlapping\n- the notification drawer drops its task section and the bell stops\n  turning into a spinner; PendingTasks and NoTasksRunning are removed\n  along with the unused no_task_running key in every locale\n- waitForNoRunningTasks polls the pill, which renders under the same\n  condition the bell's spinner did",
          "timestamp": "2026-09-15T15:49:55Z",
          "url": "https://github.com/rotki/rotki/commit/b5c98a2c08eb913a21a03da71049f303aab442d9"
        },
        "date": 1789540495328,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2539.93,
            "unit": "ms",
            "extra": "min 2459.18ms, stddev 1670.95ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1461.8,
            "unit": "ms",
            "extra": "min 1366.03ms, stddev 417.2ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.95,
            "unit": "ms",
            "extra": "min 6.75ms, stddev 0.15ms"
          },
          {
            "name": "small/asset_search",
            "value": 41.93,
            "unit": "ms",
            "extra": "min 41.21ms, stddev 0.37ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.5,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.72,
            "unit": "ms",
            "extra": "min 123.56ms, stddev 1.72ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.74,
            "unit": "ms",
            "extra": "min 87.22ms, stddev 0.82ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2461.37,
            "unit": "ms",
            "extra": "min 2410.91ms, stddev 37.05ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1506.36,
            "unit": "ms",
            "extra": "min 1463.22ms, stddev 28.11ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 961.25,
            "unit": "ms",
            "extra": "min 960.01ms, stddev 2.36ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 959.08,
            "unit": "ms",
            "extra": "min 957.83ms, stddev 4.19ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1065.88,
            "unit": "ms",
            "extra": "min 1062.64ms, stddev 3.42ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 947.28,
            "unit": "ms",
            "extra": "min 943.24ms, stddev 4.04ms"
          },
          {
            "name": "whale/asset_search",
            "value": 43.3,
            "unit": "ms",
            "extra": "min 41.22ms, stddev 1.09ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.56,
            "unit": "ms",
            "extra": "min 2.47ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.08ms, stddev 0.03ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1517.16,
            "unit": "ms",
            "extra": "min 1512.36ms, stddev 5.71ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1718.52,
            "unit": "ms",
            "extra": "min 1691.58ms, stddev 14.97ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c13f20fe853860ce373fff6cc64ebf116b922bd1",
          "message": "Flag for log destination (#13145)",
          "timestamp": "2026-09-16T15:51:28Z",
          "url": "https://github.com/rotki/rotki/commit/c13f20fe853860ce373fff6cc64ebf116b922bd1"
        },
        "date": 1789626874332,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2258.99,
            "unit": "ms",
            "extra": "min 2205.7ms, stddev 1579.92ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1335.61,
            "unit": "ms",
            "extra": "min 1290.18ms, stddev 416.37ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.82,
            "unit": "ms",
            "extra": "min 6.54ms, stddev 0.73ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.4,
            "unit": "ms",
            "extra": "min 39.85ms, stddev 1.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.64,
            "unit": "ms",
            "extra": "min 2.5ms, stddev 0.17ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 2.01ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 108.01,
            "unit": "ms",
            "extra": "min 106.75ms, stddev 6.85ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 72.27,
            "unit": "ms",
            "extra": "min 71.22ms, stddev 32.32ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2204.81,
            "unit": "ms",
            "extra": "min 2157.23ms, stddev 41.85ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1397.76,
            "unit": "ms",
            "extra": "min 1340.75ms, stddev 38.17ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 972.12,
            "unit": "ms",
            "extra": "min 968.52ms, stddev 6.41ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 973.91,
            "unit": "ms",
            "extra": "min 965.86ms, stddev 5.45ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1078.63,
            "unit": "ms",
            "extra": "min 1065.85ms, stddev 6.95ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 959.18,
            "unit": "ms",
            "extra": "min 951.26ms, stddev 6.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.77,
            "unit": "ms",
            "extra": "min 39.24ms, stddev 0.79ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.68,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1469.62,
            "unit": "ms",
            "extra": "min 1456.01ms, stddev 10.03ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1685.1,
            "unit": "ms",
            "extra": "min 1675.21ms, stddev 11.23ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "31aba39236da1f360e6b61c984affdc576946e62",
          "message": "Improve negative balance options for withdrawal from exchanges (#13153)",
          "timestamp": "2026-09-17T17:49:55Z",
          "url": "https://github.com/rotki/rotki/commit/31aba39236da1f360e6b61c984affdc576946e62"
        },
        "date": 1789713009999,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2456.84,
            "unit": "ms",
            "extra": "min 2403.46ms, stddev 1680.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1410.72,
            "unit": "ms",
            "extra": "min 1375.26ms, stddev 436.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.32,
            "unit": "ms",
            "extra": "min 7.0ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.16,
            "unit": "ms",
            "extra": "min 39.79ms, stddev 0.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.46,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 122.99,
            "unit": "ms",
            "extra": "min 121.27ms, stddev 2.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.71,
            "unit": "ms",
            "extra": "min 85.56ms, stddev 1.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2461.14,
            "unit": "ms",
            "extra": "min 2405.04ms, stddev 25.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1503.46,
            "unit": "ms",
            "extra": "min 1446.22ms, stddev 30.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 965.66,
            "unit": "ms",
            "extra": "min 958.68ms, stddev 7.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 964.8,
            "unit": "ms",
            "extra": "min 952.44ms, stddev 7.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1064.93,
            "unit": "ms",
            "extra": "min 1063.58ms, stddev 5.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 945.31,
            "unit": "ms",
            "extra": "min 942.18ms, stddev 6.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.36,
            "unit": "ms",
            "extra": "min 40.24ms, stddev 0.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1510.34,
            "unit": "ms",
            "extra": "min 1498.86ms, stddev 10.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1693.86,
            "unit": "ms",
            "extra": "min 1688.8ms, stddev 8.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "b90ea4bf0fa5ef4e0b078c9e5c3ac6813a7fe09e",
          "message": "docs(changelog): mention adding a source",
          "timestamp": "2026-09-18T14:39:56Z",
          "url": "https://github.com/rotki/rotki/commit/b90ea4bf0fa5ef4e0b078c9e5c3ac6813a7fe09e"
        },
        "date": 1789799253774,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1997.52,
            "unit": "ms",
            "extra": "min 1943.02ms, stddev 1362.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1188.81,
            "unit": "ms",
            "extra": "min 1058.37ms, stddev 347.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.42,
            "unit": "ms",
            "extra": "min 5.24ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33.34,
            "unit": "ms",
            "extra": "min 32.16ms, stddev 0.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.57,
            "unit": "ms",
            "extra": "min 1.55ms, stddev 0.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.09,
            "unit": "ms",
            "extra": "min 84.78ms, stddev 1.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 60.57,
            "unit": "ms",
            "extra": "min 59.44ms, stddev 21.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1944.61,
            "unit": "ms",
            "extra": "min 1943.63ms, stddev 31.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1219.72,
            "unit": "ms",
            "extra": "min 1142.01ms, stddev 63.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 820.43,
            "unit": "ms",
            "extra": "min 815.42ms, stddev 3.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 815.72,
            "unit": "ms",
            "extra": "min 813.89ms, stddev 2.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 899.75,
            "unit": "ms",
            "extra": "min 893.3ms, stddev 5.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 805.08,
            "unit": "ms",
            "extra": "min 803.86ms, stddev 1.51ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 35.24,
            "unit": "ms",
            "extra": "min 33.41ms, stddev 0.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.92,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.5ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1234.74,
            "unit": "ms",
            "extra": "min 1227.67ms, stddev 6.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1478.12,
            "unit": "ms",
            "extra": "min 1459.02ms, stddev 100.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "3cac3ba99ec57803503016a33c0d7bd053d463b0",
          "message": "Support Aztec staking\n\nFix #13164",
          "timestamp": "2026-09-19T09:12:08Z",
          "url": "https://github.com/rotki/rotki/commit/3cac3ba99ec57803503016a33c0d7bd053d463b0"
        },
        "date": 1789887026189,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1996.64,
            "unit": "ms",
            "extra": "min 1942.44ms, stddev 1357.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1480.4,
            "unit": "ms",
            "extra": "min 1184.15ms, stddev 316.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.53,
            "unit": "ms",
            "extra": "min 5.42ms, stddev 0.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 34.05,
            "unit": "ms",
            "extra": "min 33.46ms, stddev 0.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.91,
            "unit": "ms",
            "extra": "min 1.76ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.57,
            "unit": "ms",
            "extra": "min 1.48ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 88.45,
            "unit": "ms",
            "extra": "min 86.87ms, stddev 1.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 61.63,
            "unit": "ms",
            "extra": "min 59.93ms, stddev 4.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1997.74,
            "unit": "ms",
            "extra": "min 1997.0ms, stddev 45.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1403.11,
            "unit": "ms",
            "extra": "min 1307.98ms, stddev 79.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 823.05,
            "unit": "ms",
            "extra": "min 814.26ms, stddev 4.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 817.73,
            "unit": "ms",
            "extra": "min 815.92ms, stddev 3.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 905.7,
            "unit": "ms",
            "extra": "min 895.69ms, stddev 5.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 805.79,
            "unit": "ms",
            "extra": "min 800.98ms, stddev 3.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 34.58,
            "unit": "ms",
            "extra": "min 34.18ms, stddev 0.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.9,
            "unit": "ms",
            "extra": "min 1.78ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.57,
            "unit": "ms",
            "extra": "min 1.48ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1233.02,
            "unit": "ms",
            "extra": "min 1229.42ms, stddev 9.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1505.6,
            "unit": "ms",
            "extra": "min 1438.3ms, stddev 72.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "3cac3ba99ec57803503016a33c0d7bd053d463b0",
          "message": "Support Aztec staking\n\nFix #13164",
          "timestamp": "2026-09-19T09:12:08Z",
          "url": "https://github.com/rotki/rotki/commit/3cac3ba99ec57803503016a33c0d7bd053d463b0"
        },
        "date": 1789973847544,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2401.64,
            "unit": "ms",
            "extra": "min 2400.81ms, stddev 1664.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1387.56,
            "unit": "ms",
            "extra": "min 1372.43ms, stddev 415.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.22,
            "unit": "ms",
            "extra": "min 6.97ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.84,
            "unit": "ms",
            "extra": "min 39.79ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.45,
            "unit": "ms",
            "extra": "min 2.33ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.07,
            "unit": "ms",
            "extra": "min 122.9ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.75,
            "unit": "ms",
            "extra": "min 85.51ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2400.87,
            "unit": "ms",
            "extra": "min 2354.29ms, stddev 21.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1639.16,
            "unit": "ms",
            "extra": "min 1621.9ms, stddev 36.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 951.16,
            "unit": "ms",
            "extra": "min 949.45ms, stddev 1.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 950.62,
            "unit": "ms",
            "extra": "min 948.82ms, stddev 1.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1057.04,
            "unit": "ms",
            "extra": "min 1052.51ms, stddev 2.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 937.54,
            "unit": "ms",
            "extra": "min 936.6ms, stddev 2.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.16,
            "unit": "ms",
            "extra": "min 40.07ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.44,
            "unit": "ms",
            "extra": "min 2.35ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1493.56,
            "unit": "ms",
            "extra": "min 1490.6ms, stddev 2.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1671.22,
            "unit": "ms",
            "extra": "min 1669.42ms, stddev 4.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "15836a712e0f6592a7e07b7809d4de2f975a4c87",
          "message": "test(frontend): cover the price oracle settings",
          "timestamp": "2026-09-21T15:08:46Z",
          "url": "https://github.com/rotki/rotki/commit/15836a712e0f6592a7e07b7809d4de2f975a4c87"
        },
        "date": 1790059380878,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2309.18,
            "unit": "ms",
            "extra": "min 2258.03ms, stddev 1606.75ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1335.04,
            "unit": "ms",
            "extra": "min 1295.51ms, stddev 418.87ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.52,
            "unit": "ms",
            "extra": "min 7.36ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.72,
            "unit": "ms",
            "extra": "min 40.36ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.78,
            "unit": "ms",
            "extra": "min 2.56ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.1ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 107.7,
            "unit": "ms",
            "extra": "min 106.58ms, stddev 1.01ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 74.42,
            "unit": "ms",
            "extra": "min 72.22ms, stddev 1.01ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2259.83,
            "unit": "ms",
            "extra": "min 2207.4ms, stddev 41.26ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1532.48,
            "unit": "ms",
            "extra": "min 1522.14ms, stddev 39.39ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 981.11,
            "unit": "ms",
            "extra": "min 979.54ms, stddev 0.8ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 978.38,
            "unit": "ms",
            "extra": "min 976.62ms, stddev 2.48ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1083.63,
            "unit": "ms",
            "extra": "min 1079.93ms, stddev 2.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 966.23,
            "unit": "ms",
            "extra": "min 964.67ms, stddev 1.34ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.34,
            "unit": "ms",
            "extra": "min 40.85ms, stddev 0.33ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.66,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 1.96ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1473.76,
            "unit": "ms",
            "extra": "min 1459.1ms, stddev 7.13ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1698.21,
            "unit": "ms",
            "extra": "min 1684.9ms, stddev 8.06ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "fa0d99ebdab9bc031b1ef1ba43162c38d548171d",
          "message": "test(frontend): skip minifying the coverage build\n\nV8 coverage of minified chunks does not map back to the right lines.\nThe minifier moves, merges and inlines statements, so executed code\nlands on the wrong source ranges or on none: aggregateTotals() in\naccount-helpers.ts ran 168 times by istanbul's count, yet the minified\nreport had its body at 0. Click handlers and computed bodies in SFCs had\nno line at all.\n\nOn the same 26 tests, an unminified build keeps 78% of the unit report's\n.vue lines and 94% of its .ts lines, against 61% and 66% minified, with\nfive times the .vue branch data. The report agrees with istanbul source\ninstrumentation on 98.9% of shared .ts lines, and two runs of it differ\non 0.08% of lines.\n\nVITE_COVERAGE is only set for the e2e coverage build, so a release is\nstill minified. The e2e suite now runs against an unminified bundle.",
          "timestamp": "2026-09-21T16:53:03Z",
          "url": "https://github.com/rotki/rotki/commit/fa0d99ebdab9bc031b1ef1ba43162c38d548171d"
        },
        "date": 1790145110419,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2520.57,
            "unit": "ms",
            "extra": "min 2515.05ms, stddev 1760.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1418.02,
            "unit": "ms",
            "extra": "min 1403.12ms, stddev 461.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.82,
            "unit": "ms",
            "extra": "min 7.43ms, stddev 0.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 44.31,
            "unit": "ms",
            "extra": "min 43.35ms, stddev 0.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.61,
            "unit": "ms",
            "extra": "min 2.52ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 2.11ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 132.39,
            "unit": "ms",
            "extra": "min 125.24ms, stddev 3.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 92.13,
            "unit": "ms",
            "extra": "min 88.55ms, stddev 23.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2517.15,
            "unit": "ms",
            "extra": "min 2516.3ms, stddev 23.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1682.92,
            "unit": "ms",
            "extra": "min 1641.63ms, stddev 35.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 974.99,
            "unit": "ms",
            "extra": "min 970.02ms, stddev 3.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 967.61,
            "unit": "ms",
            "extra": "min 962.86ms, stddev 5.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1074.03,
            "unit": "ms",
            "extra": "min 1071.4ms, stddev 2.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 957.07,
            "unit": "ms",
            "extra": "min 955.89ms, stddev 1.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 44.17,
            "unit": "ms",
            "extra": "min 40.52ms, stddev 1.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.56,
            "unit": "ms",
            "extra": "min 2.53ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1525.97,
            "unit": "ms",
            "extra": "min 1522.24ms, stddev 4.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1729.84,
            "unit": "ms",
            "extra": "min 1711.44ms, stddev 12.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "e8d14e108350a69416f5d77aec39fee4539b0de8",
          "message": "refactor(frontend): replace SimpleTable with RuiTable\n\nRuiTable (ui-library 2.26.0) covers what SimpleTable did and adds\nshared loading, error and empty states. The RPC node manager and the\nprioritized list drop their hand-rolled state rows for those props, and\nthe simple RPC manager moves its add button into the empty slot.\n\nRuiTable scopes its cell rules under :where(), so cell overrides no\nlonger need !important.",
          "timestamp": "2026-09-23T09:02:35Z",
          "url": "https://github.com/rotki/rotki/commit/e8d14e108350a69416f5d77aec39fee4539b0de8"
        },
        "date": 1790231925030,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2514.14,
            "unit": "ms",
            "extra": "min 2446.78ms, stddev 1736.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1473.97,
            "unit": "ms",
            "extra": "min 1461.08ms, stddev 456.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.47,
            "unit": "ms",
            "extra": "min 7.3ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 43.51,
            "unit": "ms",
            "extra": "min 42.09ms, stddev 1.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.66,
            "unit": "ms",
            "extra": "min 2.37ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.73,
            "unit": "ms",
            "extra": "min 126.02ms, stddev 1.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 89.24,
            "unit": "ms",
            "extra": "min 88.17ms, stddev 0.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2565.7,
            "unit": "ms",
            "extra": "min 2465.59ms, stddev 45.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1690.14,
            "unit": "ms",
            "extra": "min 1671.97ms, stddev 17.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 964.19,
            "unit": "ms",
            "extra": "min 961.15ms, stddev 3.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 961.22,
            "unit": "ms",
            "extra": "min 960.6ms, stddev 2.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1068.95,
            "unit": "ms",
            "extra": "min 1066.32ms, stddev 1.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 949.93,
            "unit": "ms",
            "extra": "min 945.43ms, stddev 3.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 43.71,
            "unit": "ms",
            "extra": "min 41.07ms, stddev 2.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.69,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.18,
            "unit": "ms",
            "extra": "min 1.96ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1518.82,
            "unit": "ms",
            "extra": "min 1509.06ms, stddev 7.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1718.84,
            "unit": "ms",
            "extra": "min 1700.05ms, stddev 11.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "d8e1ac317461d28fa5ccf98031f6946896205e01",
          "message": "fix(frontend): lock price refresh only on refresh\n\nThe price refresh buttons, the price rows' loading state, the manual\nbalances table and the dashboard's busy flag all read the whole PRICES\nactivity kind. That kind also covers historic and daily lookups, the\noracle cache and manual price edits, so a single historic lookup\ndisabled every refresh button and put every price row in loading.\n\nusePriceRefresh now exposes `refreshing`, true only while the exchange\nrates or the latest prices are being fetched, and the four call sites\nread it instead.",
          "timestamp": "2026-09-24T15:03:53Z",
          "url": "https://github.com/rotki/rotki/commit/d8e1ac317461d28fa5ccf98031f6946896205e01"
        },
        "date": 1790317827770,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1378,
            "unit": "ms",
            "extra": "min 1323.57ms, stddev 1177.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 743.23,
            "unit": "ms",
            "extra": "min 729.49ms, stddev 277.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.9,
            "unit": "ms",
            "extra": "min 3.69ms, stddev 0.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 22.41,
            "unit": "ms",
            "extra": "min 21.97ms, stddev 1.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.34,
            "unit": "ms",
            "extra": "min 1.27ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.02,
            "unit": "ms",
            "extra": "min 0.97ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 56.49,
            "unit": "ms",
            "extra": "min 56.42ms, stddev 1.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 37.6,
            "unit": "ms",
            "extra": "min 37.24ms, stddev 0.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1480.59,
            "unit": "ms",
            "extra": "min 1376.53ms, stddev 57.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 874.06,
            "unit": "ms",
            "extra": "min 865.53ms, stddev 20.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 572.34,
            "unit": "ms",
            "extra": "min 555.33ms, stddev 8.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 557.74,
            "unit": "ms",
            "extra": "min 550.4ms, stddev 13.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 615.08,
            "unit": "ms",
            "extra": "min 606.74ms, stddev 9.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 551.1,
            "unit": "ms",
            "extra": "min 542.7ms, stddev 7.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 25.65,
            "unit": "ms",
            "extra": "min 23.05ms, stddev 1.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.39,
            "unit": "ms",
            "extra": "min 1.27ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.12,
            "unit": "ms",
            "extra": "min 1.01ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 818.85,
            "unit": "ms",
            "extra": "min 800.43ms, stddev 9.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 945.99,
            "unit": "ms",
            "extra": "min 909.13ms, stddev 17.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "a5e34ac683710c2a22061c7a49da6514205c4d28",
          "message": "test(frontend): cover empty account groups\n\nA tracked address whose balances have not loaded yet, and an xpub with no derived addresses, both show as empty rows with nothing to expand.",
          "timestamp": "2026-09-25T14:25:31Z",
          "url": "https://github.com/rotki/rotki/commit/a5e34ac683710c2a22061c7a49da6514205c4d28"
        },
        "date": 1790404388262,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2001.91,
            "unit": "ms",
            "extra": "min 1953.08ms, stddev 1338.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1179.1,
            "unit": "ms",
            "extra": "min 1063.11ms, stddev 354.84ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.4,
            "unit": "ms",
            "extra": "min 5.22ms, stddev 0.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33.14,
            "unit": "ms",
            "extra": "min 32.53ms, stddev 1.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.4ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.84,
            "unit": "ms",
            "extra": "min 85.33ms, stddev 2.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 60.88,
            "unit": "ms",
            "extra": "min 59.73ms, stddev 49.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1942.29,
            "unit": "ms",
            "extra": "min 1890.0ms, stddev 30.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1386.22,
            "unit": "ms",
            "extra": "min 1317.96ms, stddev 47.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 812.62,
            "unit": "ms",
            "extra": "min 810.03ms, stddev 3.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 812.82,
            "unit": "ms",
            "extra": "min 809.37ms, stddev 3.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 896.45,
            "unit": "ms",
            "extra": "min 893.54ms, stddev 2.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 802.06,
            "unit": "ms",
            "extra": "min 796.25ms, stddev 3.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 33.32,
            "unit": "ms",
            "extra": "min 32.84ms, stddev 0.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.8ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.43ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1226.87,
            "unit": "ms",
            "extra": "min 1222.03ms, stddev 5.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1416.91,
            "unit": "ms",
            "extra": "min 1412.98ms, stddev 70.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "a5e34ac683710c2a22061c7a49da6514205c4d28",
          "message": "test(frontend): cover empty account groups\n\nA tracked address whose balances have not loaded yet, and an xpub with no derived addresses, both show as empty rows with nothing to expand.",
          "timestamp": "2026-09-25T14:25:31Z",
          "url": "https://github.com/rotki/rotki/commit/a5e34ac683710c2a22061c7a49da6514205c4d28"
        },
        "date": 1790492455022,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2414.79,
            "unit": "ms",
            "extra": "min 2406.56ms, stddev 1636.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1429.8,
            "unit": "ms",
            "extra": "min 1419.95ms, stddev 425.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.14,
            "unit": "ms",
            "extra": "min 6.91ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.87,
            "unit": "ms",
            "extra": "min 39.42ms, stddev 0.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.41,
            "unit": "ms",
            "extra": "min 2.32ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.59,
            "unit": "ms",
            "extra": "min 121.2ms, stddev 1.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.11,
            "unit": "ms",
            "extra": "min 84.91ms, stddev 0.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2408.23,
            "unit": "ms",
            "extra": "min 2405.72ms, stddev 5.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1687.11,
            "unit": "ms",
            "extra": "min 1630.18ms, stddev 26.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 968.21,
            "unit": "ms",
            "extra": "min 965.48ms, stddev 4.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 967.99,
            "unit": "ms",
            "extra": "min 960.12ms, stddev 5.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1072.62,
            "unit": "ms",
            "extra": "min 1069.54ms, stddev 3.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 953.07,
            "unit": "ms",
            "extra": "min 948.6ms, stddev 3.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.88,
            "unit": "ms",
            "extra": "min 40.3ms, stddev 0.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.35,
            "unit": "ms",
            "extra": "min 2.26ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.96,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1513.06,
            "unit": "ms",
            "extra": "min 1507.8ms, stddev 2.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1691.61,
            "unit": "ms",
            "extra": "min 1683.8ms, stddev 5.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "a5e34ac683710c2a22061c7a49da6514205c4d28",
          "message": "test(frontend): cover empty account groups\n\nA tracked address whose balances have not loaded yet, and an xpub with no derived addresses, both show as empty rows with nothing to expand.",
          "timestamp": "2026-09-25T14:25:31Z",
          "url": "https://github.com/rotki/rotki/commit/a5e34ac683710c2a22061c7a49da6514205c4d28"
        },
        "date": 1790580511249,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1895.24,
            "unit": "ms",
            "extra": "min 1887.26ms, stddev 1305.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1106.36,
            "unit": "ms",
            "extra": "min 1058.46ms, stddev 350.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.14,
            "unit": "ms",
            "extra": "min 5.06ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 31.85,
            "unit": "ms",
            "extra": "min 31.52ms, stddev 0.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.82,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.45,
            "unit": "ms",
            "extra": "min 1.42ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 84.38,
            "unit": "ms",
            "extra": "min 83.93ms, stddev 0.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.17,
            "unit": "ms",
            "extra": "min 57.81ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1888.22,
            "unit": "ms",
            "extra": "min 1861.69ms, stddev 11.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1280.6,
            "unit": "ms",
            "extra": "min 1270.85ms, stddev 20.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 811.44,
            "unit": "ms",
            "extra": "min 809.02ms, stddev 2.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 811.01,
            "unit": "ms",
            "extra": "min 808.4ms, stddev 1.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 896.05,
            "unit": "ms",
            "extra": "min 892.31ms, stddev 1.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 799.68,
            "unit": "ms",
            "extra": "min 797.46ms, stddev 1.51ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.36,
            "unit": "ms",
            "extra": "min 32.16ms, stddev 0.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.85,
            "unit": "ms",
            "extra": "min 1.74ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.54,
            "unit": "ms",
            "extra": "min 1.43ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1216.14,
            "unit": "ms",
            "extra": "min 1211.18ms, stddev 2.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1378.43,
            "unit": "ms",
            "extra": "min 1374.75ms, stddev 4.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "1d409576f1112b65b9c0cc251bff0789e399f823",
          "message": "feat(frontend): list premium and Binance in center\n\nTwo more one-off notifications become action center rows under\nIntegrations & keys.\n\n- Premium inactive: the backend reports premium status on every hourly\n  check, but only while a premium key is saved, so an inactive report\n  means a saved key that does not work. The row names the cause:\n  expired (renew), device limit (the backend's own explanation) or an\n  unreachable server (rotki retries, so it is only worth a look). It\n  offers removing the key, and leaves once a check finds the key\n  working, a new key is saved or the key is removed. A pure reader in\n  premium/core turns the report into a status. \"Premium activated\"\n  stays a notification, shown only on a change.\n- Binance pairs missing: raised when a trade history query finds an\n  account with no market pairs selected, one row per account. It\n  leaves once pairs are saved, the account is removed or renamed, or a\n  re-check finds pairs, and it offers \"Do not show again for this\n  account\" (suppressBinancePairsMissing) for balance-only accounts.\n\nThe notification texts nothing else uses are removed from every\nlocale.",
          "timestamp": "2026-09-28T15:15:03Z",
          "url": "https://github.com/rotki/rotki/commit/1d409576f1112b65b9c0cc251bff0789e399f823"
        },
        "date": 1790666750224,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2518.83,
            "unit": "ms",
            "extra": "min 2471.61ms, stddev 1667.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1456.16,
            "unit": "ms",
            "extra": "min 1396.22ms, stddev 410.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.48,
            "unit": "ms",
            "extra": "min 7.03ms, stddev 0.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 43.25,
            "unit": "ms",
            "extra": "min 41.23ms, stddev 3.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.61,
            "unit": "ms",
            "extra": "min 2.44ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 1.96ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.83,
            "unit": "ms",
            "extra": "min 123.41ms, stddev 5.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.63,
            "unit": "ms",
            "extra": "min 85.04ms, stddev 4.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2569,
            "unit": "ms",
            "extra": "min 2530.28ms, stddev 17.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1719.37,
            "unit": "ms",
            "extra": "min 1682.82ms, stddev 23.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 979.13,
            "unit": "ms",
            "extra": "min 972.49ms, stddev 7.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 975.7,
            "unit": "ms",
            "extra": "min 973.2ms, stddev 3.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1081.65,
            "unit": "ms",
            "extra": "min 1075.96ms, stddev 4.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 962.77,
            "unit": "ms",
            "extra": "min 956.3ms, stddev 5.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 46.71,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 2.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.56,
            "unit": "ms",
            "extra": "min 2.55ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1539.91,
            "unit": "ms",
            "extra": "min 1518.24ms, stddev 11.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1745.94,
            "unit": "ms",
            "extra": "min 1721.8ms, stddev 22.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "adc5191fc53accdd436ca07be705d562e3715552",
          "message": "refactor(frontend): plan an account delete once\n\nThe confirmation wording and the delete request each ran their own case\nanalysis over the row, so a change to one that missed the other would\ntell the user it deletes something other than what it sends. The row is\nnow turned once into an AccountDeletion in accounts/core, discriminated\nby an as-const DeletionKind, and both the message and the request switch\nover that one value, which fails to compile when a kind is unhandled.\n\nWhat left the backend is a RemovedAccounts rather than a string list\nthat held addresses, validator keys and xpubs alike, and the store prune\nis the pure withoutRemoved, which no longer deletes entries from the\nbalances store's own per-chain object before replacing it. Each removal\nresolves to an Option of what it removed, so a failed or cancelled\ndelete prunes nothing by construction.",
          "timestamp": "2026-09-29T12:10:11Z",
          "url": "https://github.com/rotki/rotki/commit/adc5191fc53accdd436ca07be705d562e3715552"
        },
        "date": 1790752504499,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1838.57,
            "unit": "ms",
            "extra": "min 1790.02ms, stddev 1304.72ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1109.57,
            "unit": "ms",
            "extra": "min 1069.61ms, stddev 341.09ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.63,
            "unit": "ms",
            "extra": "min 5.56ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.12,
            "unit": "ms",
            "extra": "min 31.47ms, stddev 0.66ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.75,
            "unit": "ms",
            "extra": "min 1.69ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 84.13,
            "unit": "ms",
            "extra": "min 83.5ms, stddev 8.86ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 57.16,
            "unit": "ms",
            "extra": "min 56.7ms, stddev 14.52ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1788.42,
            "unit": "ms",
            "extra": "min 1784.76ms, stddev 3.36ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1286.06,
            "unit": "ms",
            "extra": "min 1268.83ms, stddev 19.88ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 814.22,
            "unit": "ms",
            "extra": "min 806.58ms, stddev 4.5ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 811.37,
            "unit": "ms",
            "extra": "min 809.99ms, stddev 1.59ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 899.77,
            "unit": "ms",
            "extra": "min 892.13ms, stddev 4.88ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 800.71,
            "unit": "ms",
            "extra": "min 798.97ms, stddev 1.66ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.16,
            "unit": "ms",
            "extra": "min 31.7ms, stddev 0.55ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.68,
            "unit": "ms",
            "extra": "min 1.56ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1226.18,
            "unit": "ms",
            "extra": "min 1218.82ms, stddev 4.33ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1380.07,
            "unit": "ms",
            "extra": "min 1372.63ms, stddev 4.94ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "a18159a9dde6ade36d34acad21ed01990720543b",
          "message": "feat(frontend): fold and reorder action center\n\nSections now come in the order their fixes depend on each other: keys\nfirst, then chains, history and assets. A missing key or indexer leaves\nthe chains and history behind it incomplete, so it is worth fixing first.\nThe order is fixed, so a section never moves while it is being read.\n\nEach section header folds its rows away. A folded header keeps the row\ncount, coloured by its most pressing row, and says when a new row is\ninside. The folded sections are kept per user in local storage.",
          "timestamp": "2026-09-30T13:21:46Z",
          "url": "https://github.com/rotki/rotki/commit/a18159a9dde6ade36d34acad21ed01990720543b"
        },
        "date": 1790840601996,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2622.32,
            "unit": "ms",
            "extra": "min 2514.92ms, stddev 1719.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1489.47,
            "unit": "ms",
            "extra": "min 1415.64ms, stddev 399.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.58,
            "unit": "ms",
            "extra": "min 7.15ms, stddev 0.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 44.08,
            "unit": "ms",
            "extra": "min 40.5ms, stddev 2.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.66,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 129.16,
            "unit": "ms",
            "extra": "min 125.34ms, stddev 2.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.61,
            "unit": "ms",
            "extra": "min 86.22ms, stddev 3.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2621.25,
            "unit": "ms",
            "extra": "min 2461.42ms, stddev 78.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1758.98,
            "unit": "ms",
            "extra": "min 1627.61ms, stddev 77.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 978.08,
            "unit": "ms",
            "extra": "min 973.26ms, stddev 4.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 977.82,
            "unit": "ms",
            "extra": "min 966.06ms, stddev 10.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1075.36,
            "unit": "ms",
            "extra": "min 1061.81ms, stddev 8.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 964.41,
            "unit": "ms",
            "extra": "min 949.43ms, stddev 9.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 45.69,
            "unit": "ms",
            "extra": "min 43.98ms, stddev 1.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.77,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.39,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1530.66,
            "unit": "ms",
            "extra": "min 1503.06ms, stddev 19.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1751.66,
            "unit": "ms",
            "extra": "min 1682.0ms, stddev 39.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "a18159a9dde6ade36d34acad21ed01990720543b",
          "message": "feat(frontend): fold and reorder action center\n\nSections now come in the order their fixes depend on each other: keys\nfirst, then chains, history and assets. A missing key or indexer leaves\nthe chains and history behind it incomplete, so it is worth fixing first.\nThe order is fixed, so a section never moves while it is being read.\n\nEach section header folds its rows away. A folded header keeps the row\ncount, coloured by its most pressing row, and says when a new row is\ninside. The folded sections are kept per user in local storage.",
          "timestamp": "2026-09-30T13:21:46Z",
          "url": "https://github.com/rotki/rotki/commit/a18159a9dde6ade36d34acad21ed01990720543b"
        },
        "date": 1790926044157,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2404.94,
            "unit": "ms",
            "extra": "min 2399.58ms, stddev 1724.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1430.07,
            "unit": "ms",
            "extra": "min 1369.07ms, stddev 445.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.19,
            "unit": "ms",
            "extra": "min 7.09ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.2,
            "unit": "ms",
            "extra": "min 39.43ms, stddev 0.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.36ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.01,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 122.82,
            "unit": "ms",
            "extra": "min 121.94ms, stddev 0.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.39,
            "unit": "ms",
            "extra": "min 85.48ms, stddev 0.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2403.89,
            "unit": "ms",
            "extra": "min 2352.36ms, stddev 36.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1651.07,
            "unit": "ms",
            "extra": "min 1625.86ms, stddev 21.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 994.35,
            "unit": "ms",
            "extra": "min 951.97ms, stddev 19.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 988.16,
            "unit": "ms",
            "extra": "min 950.14ms, stddev 17.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1081.47,
            "unit": "ms",
            "extra": "min 1055.47ms, stddev 13.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 970.63,
            "unit": "ms",
            "extra": "min 938.51ms, stddev 17.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40,
            "unit": "ms",
            "extra": "min 39.85ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.39,
            "unit": "ms",
            "extra": "min 2.29ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1514.87,
            "unit": "ms",
            "extra": "min 1498.58ms, stddev 7.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1688.2,
            "unit": "ms",
            "extra": "min 1679.15ms, stddev 8.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "a0fc8a5a0e41c02fa6559e0386155201b1f08cb9",
          "message": "Merge branch 'bugfixes' into develop\n\n# Conflicts:\n#\t.github/workflows/rotki_dev_builds.yml\n#\t.github/workflows/rotki_release.yaml\n#\t.github/workflows/task_e2e_tests.yml\n#\tdocs/changelog.rst\n#\tfrontend/app/src/locales/en.json\n#\tfrontend/app/src/modules/accounts/blockchain/use-account-delete.removals.spec.ts\n#\tfrontend/app/src/modules/accounts/blockchain/use-account-delete.ts\n#\tfrontend/app/src/modules/accounts/management/AccountForm.vue\n#\tfrontend/app/src/modules/assets/prices/use-price-refresh.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/missing-api-key.spec.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/missing-api-key.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/no-available-indexers.spec.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/no-available-indexers.ts\n#\tfrontend/app/src/modules/core/notifications/use-notification-cooldown.spec.ts\n#\tfrontend/app/src/modules/core/tasks/use-task-api.ts\n#\tfrontend/app/src/modules/dashboard/snapshots/composables/use-snapshot-draft.spec.ts\n#\tfrontend/app/src/modules/dashboard/snapshots/composables/use-snapshot-draft.ts\n#\tfrontend/app/src/modules/history/events/BridgePotentialMatchesDialog.vue\n#\tfrontend/app/src/modules/history/events/HistoryEventsDecodingStatus.spec.ts\n#\tfrontend/app/src/modules/history/events/HistoryEventsDecodingStatus.vue\n#\tfrontend/app/src/modules/history/events/HistoryEventsProtocolCacheUpdateStatus.vue\n#\tfrontend/app/src/modules/history/events/PotentialMatchesDialog.vue\n#\tfrontend/app/src/modules/history/events/PotentialMatchesList.vue\n#\tfrontend/app/src/modules/history/events/history-event-fields.spec.ts\n#\tfrontend/app/src/modules/history/events/tx/RepullingExchangeForm.spec.ts\n#\tfrontend/app/src/modules/history/events/tx/use-transaction-sync.spec.ts\n#\tfrontend/app/src/modules/history/events/tx/use-transaction-sync.ts\n#\tfrontend/app/src/modules/history/events/use-history-events-auto-fetch.ts\n#\tfrontend/app/src/modules/history/internal-tx-conflicts/InternalTxConflictsDialog.vue\n#\tfrontend/app/src/modules/reports/use-report-generation.spec.ts\n#\tfrontend/app/src/modules/reports/use-report-generation.ts\n#\tfrontend/app/src/modules/session/use-purge.spec.ts\n#\tfrontend/app/src/modules/session/use-purge.ts\n#\tfrontend/app/src/modules/settings/accounting/rule/AccountingRuleConflictsDialog.vue\n#\tfrontend/app/src/modules/settings/data-security/data-management/PurgeData.vue\n#\tfrontend/app/src/modules/settings/evm/IndexerOrderSetting.spec.ts\n#\tfrontend/app/src/modules/shell/app/AssetConflictDialog.vue\n#\tfrontend/app/tests/e2e/pages/snapshot-list-page.ts\n#\trotkehlchen/tasks/manager.py\n#\trotkehlchen/tests/unit/decoders/test_socket.py\n#\trotkehlchen/tests/unit/test_internal_tx_conflicts.py\n#\trotkehlchen/tests/unit/test_tasks_manager.py\n#\tuv.lock",
          "timestamp": "2026-10-02T15:22:53Z",
          "url": "https://github.com/rotki/rotki/commit/a0fc8a5a0e41c02fa6559e0386155201b1f08cb9"
        },
        "date": 1791010811920,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2292.19,
            "unit": "ms",
            "extra": "min 2256.35ms, stddev 1595.03ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1391.2,
            "unit": "ms",
            "extra": "min 1341.53ms, stddev 379.94ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.19,
            "unit": "ms",
            "extra": "min 6.91ms, stddev 0.3ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.99,
            "unit": "ms",
            "extra": "min 40.63ms, stddev 0.38ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.3ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.81ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 114.7,
            "unit": "ms",
            "extra": "min 113.36ms, stddev 1.2ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 77.39,
            "unit": "ms",
            "extra": "min 76.63ms, stddev 0.6ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2255.58,
            "unit": "ms",
            "extra": "min 2204.34ms, stddev 36.87ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1583.42,
            "unit": "ms",
            "extra": "min 1555.75ms, stddev 21.94ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 973.27,
            "unit": "ms",
            "extra": "min 970.25ms, stddev 2.8ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 975.88,
            "unit": "ms",
            "extra": "min 972.4ms, stddev 3.71ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1079.41,
            "unit": "ms",
            "extra": "min 1074.07ms, stddev 3.83ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 963.77,
            "unit": "ms",
            "extra": "min 955.25ms, stddev 5.15ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.97,
            "unit": "ms",
            "extra": "min 40.5ms, stddev 0.55ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.67,
            "unit": "ms",
            "extra": "min 2.52ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1501.72,
            "unit": "ms",
            "extra": "min 1492.84ms, stddev 7.44ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 710.18,
            "unit": "ms",
            "extra": "min 709.15ms, stddev 1.25ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "a0fc8a5a0e41c02fa6559e0386155201b1f08cb9",
          "message": "Merge branch 'bugfixes' into develop\n\n# Conflicts:\n#\t.github/workflows/rotki_dev_builds.yml\n#\t.github/workflows/rotki_release.yaml\n#\t.github/workflows/task_e2e_tests.yml\n#\tdocs/changelog.rst\n#\tfrontend/app/src/locales/en.json\n#\tfrontend/app/src/modules/accounts/blockchain/use-account-delete.removals.spec.ts\n#\tfrontend/app/src/modules/accounts/blockchain/use-account-delete.ts\n#\tfrontend/app/src/modules/accounts/management/AccountForm.vue\n#\tfrontend/app/src/modules/assets/prices/use-price-refresh.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/missing-api-key.spec.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/missing-api-key.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/no-available-indexers.spec.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/no-available-indexers.ts\n#\tfrontend/app/src/modules/core/notifications/use-notification-cooldown.spec.ts\n#\tfrontend/app/src/modules/core/tasks/use-task-api.ts\n#\tfrontend/app/src/modules/dashboard/snapshots/composables/use-snapshot-draft.spec.ts\n#\tfrontend/app/src/modules/dashboard/snapshots/composables/use-snapshot-draft.ts\n#\tfrontend/app/src/modules/history/events/BridgePotentialMatchesDialog.vue\n#\tfrontend/app/src/modules/history/events/HistoryEventsDecodingStatus.spec.ts\n#\tfrontend/app/src/modules/history/events/HistoryEventsDecodingStatus.vue\n#\tfrontend/app/src/modules/history/events/HistoryEventsProtocolCacheUpdateStatus.vue\n#\tfrontend/app/src/modules/history/events/PotentialMatchesDialog.vue\n#\tfrontend/app/src/modules/history/events/PotentialMatchesList.vue\n#\tfrontend/app/src/modules/history/events/history-event-fields.spec.ts\n#\tfrontend/app/src/modules/history/events/tx/RepullingExchangeForm.spec.ts\n#\tfrontend/app/src/modules/history/events/tx/use-transaction-sync.spec.ts\n#\tfrontend/app/src/modules/history/events/tx/use-transaction-sync.ts\n#\tfrontend/app/src/modules/history/events/use-history-events-auto-fetch.ts\n#\tfrontend/app/src/modules/history/internal-tx-conflicts/InternalTxConflictsDialog.vue\n#\tfrontend/app/src/modules/reports/use-report-generation.spec.ts\n#\tfrontend/app/src/modules/reports/use-report-generation.ts\n#\tfrontend/app/src/modules/session/use-purge.spec.ts\n#\tfrontend/app/src/modules/session/use-purge.ts\n#\tfrontend/app/src/modules/settings/accounting/rule/AccountingRuleConflictsDialog.vue\n#\tfrontend/app/src/modules/settings/data-security/data-management/PurgeData.vue\n#\tfrontend/app/src/modules/settings/evm/IndexerOrderSetting.spec.ts\n#\tfrontend/app/src/modules/shell/app/AssetConflictDialog.vue\n#\tfrontend/app/tests/e2e/pages/snapshot-list-page.ts\n#\trotkehlchen/tasks/manager.py\n#\trotkehlchen/tests/unit/decoders/test_socket.py\n#\trotkehlchen/tests/unit/test_internal_tx_conflicts.py\n#\trotkehlchen/tests/unit/test_tasks_manager.py\n#\tuv.lock",
          "timestamp": "2026-10-02T15:22:53Z",
          "url": "https://github.com/rotki/rotki/commit/a0fc8a5a0e41c02fa6559e0386155201b1f08cb9"
        },
        "date": 1791098486010,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2569.08,
            "unit": "ms",
            "extra": "min 2462.33ms, stddev 1638.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1426.03,
            "unit": "ms",
            "extra": "min 1388.91ms, stddev 430.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.39,
            "unit": "ms",
            "extra": "min 7.31ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 43.74,
            "unit": "ms",
            "extra": "min 40.88ms, stddev 1.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 125.47,
            "unit": "ms",
            "extra": "min 124.96ms, stddev 4.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 89.07,
            "unit": "ms",
            "extra": "min 87.46ms, stddev 2.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2474.74,
            "unit": "ms",
            "extra": "min 2461.11ms, stddev 30.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1695.95,
            "unit": "ms",
            "extra": "min 1643.53ms, stddev 38.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 966.56,
            "unit": "ms",
            "extra": "min 961.13ms, stddev 10.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 964.46,
            "unit": "ms",
            "extra": "min 962.26ms, stddev 2.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1066.76,
            "unit": "ms",
            "extra": "min 1063.31ms, stddev 3.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 949.24,
            "unit": "ms",
            "extra": "min 946.02ms, stddev 4.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 42.77,
            "unit": "ms",
            "extra": "min 40.61ms, stddev 2.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.57,
            "unit": "ms",
            "extra": "min 2.54ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.01ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1518.03,
            "unit": "ms",
            "extra": "min 1514.82ms, stddev 4.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 786.65,
            "unit": "ms",
            "extra": "min 782.11ms, stddev 7.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "a0fc8a5a0e41c02fa6559e0386155201b1f08cb9",
          "message": "Merge branch 'bugfixes' into develop\n\n# Conflicts:\n#\t.github/workflows/rotki_dev_builds.yml\n#\t.github/workflows/rotki_release.yaml\n#\t.github/workflows/task_e2e_tests.yml\n#\tdocs/changelog.rst\n#\tfrontend/app/src/locales/en.json\n#\tfrontend/app/src/modules/accounts/blockchain/use-account-delete.removals.spec.ts\n#\tfrontend/app/src/modules/accounts/blockchain/use-account-delete.ts\n#\tfrontend/app/src/modules/accounts/management/AccountForm.vue\n#\tfrontend/app/src/modules/assets/prices/use-price-refresh.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/missing-api-key.spec.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/missing-api-key.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/no-available-indexers.spec.ts\n#\tfrontend/app/src/modules/core/messaging/handlers/no-available-indexers.ts\n#\tfrontend/app/src/modules/core/notifications/use-notification-cooldown.spec.ts\n#\tfrontend/app/src/modules/core/tasks/use-task-api.ts\n#\tfrontend/app/src/modules/dashboard/snapshots/composables/use-snapshot-draft.spec.ts\n#\tfrontend/app/src/modules/dashboard/snapshots/composables/use-snapshot-draft.ts\n#\tfrontend/app/src/modules/history/events/BridgePotentialMatchesDialog.vue\n#\tfrontend/app/src/modules/history/events/HistoryEventsDecodingStatus.spec.ts\n#\tfrontend/app/src/modules/history/events/HistoryEventsDecodingStatus.vue\n#\tfrontend/app/src/modules/history/events/HistoryEventsProtocolCacheUpdateStatus.vue\n#\tfrontend/app/src/modules/history/events/PotentialMatchesDialog.vue\n#\tfrontend/app/src/modules/history/events/PotentialMatchesList.vue\n#\tfrontend/app/src/modules/history/events/history-event-fields.spec.ts\n#\tfrontend/app/src/modules/history/events/tx/RepullingExchangeForm.spec.ts\n#\tfrontend/app/src/modules/history/events/tx/use-transaction-sync.spec.ts\n#\tfrontend/app/src/modules/history/events/tx/use-transaction-sync.ts\n#\tfrontend/app/src/modules/history/events/use-history-events-auto-fetch.ts\n#\tfrontend/app/src/modules/history/internal-tx-conflicts/InternalTxConflictsDialog.vue\n#\tfrontend/app/src/modules/reports/use-report-generation.spec.ts\n#\tfrontend/app/src/modules/reports/use-report-generation.ts\n#\tfrontend/app/src/modules/session/use-purge.spec.ts\n#\tfrontend/app/src/modules/session/use-purge.ts\n#\tfrontend/app/src/modules/settings/accounting/rule/AccountingRuleConflictsDialog.vue\n#\tfrontend/app/src/modules/settings/data-security/data-management/PurgeData.vue\n#\tfrontend/app/src/modules/settings/evm/IndexerOrderSetting.spec.ts\n#\tfrontend/app/src/modules/shell/app/AssetConflictDialog.vue\n#\tfrontend/app/tests/e2e/pages/snapshot-list-page.ts\n#\trotkehlchen/tasks/manager.py\n#\trotkehlchen/tests/unit/decoders/test_socket.py\n#\trotkehlchen/tests/unit/test_internal_tx_conflicts.py\n#\trotkehlchen/tests/unit/test_tasks_manager.py\n#\tuv.lock",
          "timestamp": "2026-10-02T15:22:53Z",
          "url": "https://github.com/rotki/rotki/commit/a0fc8a5a0e41c02fa6559e0386155201b1f08cb9"
        },
        "date": 1791185734901,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2496.7,
            "unit": "ms",
            "extra": "min 2458.99ms, stddev 1678.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1433.31,
            "unit": "ms",
            "extra": "min 1378.58ms, stddev 425.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.27,
            "unit": "ms",
            "extra": "min 6.99ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.78,
            "unit": "ms",
            "extra": "min 40.12ms, stddev 1.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.32ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.23,
            "unit": "ms",
            "extra": "min 122.42ms, stddev 1.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.03,
            "unit": "ms",
            "extra": "min 85.63ms, stddev 1.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2465.93,
            "unit": "ms",
            "extra": "min 2460.77ms, stddev 74.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1647.73,
            "unit": "ms",
            "extra": "min 1630.75ms, stddev 27.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 958.83,
            "unit": "ms",
            "extra": "min 953.49ms, stddev 4.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 960.46,
            "unit": "ms",
            "extra": "min 954.39ms, stddev 4.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1065.26,
            "unit": "ms",
            "extra": "min 1058.46ms, stddev 5.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 946.69,
            "unit": "ms",
            "extra": "min 940.49ms, stddev 4.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.71,
            "unit": "ms",
            "extra": "min 39.89ms, stddev 0.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.49,
            "unit": "ms",
            "extra": "min 2.35ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1511.12,
            "unit": "ms",
            "extra": "min 1502.44ms, stddev 5.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 788.97,
            "unit": "ms",
            "extra": "min 782.9ms, stddev 2.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Relient",
            "username": "RelientS",
            "email": "mzs980722@icloud.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "21a52b3d93737cc23b160e8f91ea7e2bf152f17b",
          "message": "feat(frontend): complete the zh-CN translation\n\nTranslate the 2807 strings missing from cn.json so it covers every key in\nen.json, and revise existing entries for consistent terminology (deposit and\nwithdrawal wording, cost basis, staking, Premium, API Key), leftover\nTraditional characters and a few mistranslations.\n\nKeep concepts the app separates apart in Chinese (dismiss vs ignore, trade\nvs transaction, expense vs spend, amount as token quantity) and fix strings\nwhose meaning did not come across (time range, wrong network, partial RPC\nconnection, complete, rounding, pinned section, interface-only, profile,\nnotes limit, price in asset, synthetic events).\n\nPlaceholders, plural segments, linked messages and HTML tags match en.json\nfor every key.",
          "timestamp": "2026-10-05T16:16:10Z",
          "url": "https://github.com/rotki/rotki/commit/21a52b3d93737cc23b160e8f91ea7e2bf152f17b"
        },
        "date": 1791273677505,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1941.11,
            "unit": "ms",
            "extra": "min 1887.48ms, stddev 1387.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1151.53,
            "unit": "ms",
            "extra": "min 1071.13ms, stddev 405.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.25,
            "unit": "ms",
            "extra": "min 5.11ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.86,
            "unit": "ms",
            "extra": "min 32.4ms, stddev 0.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.75,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.47,
            "unit": "ms",
            "extra": "min 1.43ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.1,
            "unit": "ms",
            "extra": "min 84.74ms, stddev 3.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 59.86,
            "unit": "ms",
            "extra": "min 58.42ms, stddev 23.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1941.21,
            "unit": "ms",
            "extra": "min 1889.04ms, stddev 23.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1318.04,
            "unit": "ms",
            "extra": "min 1291.18ms, stddev 19.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 809.53,
            "unit": "ms",
            "extra": "min 808.06ms, stddev 5.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 808.97,
            "unit": "ms",
            "extra": "min 804.72ms, stddev 7.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 892.95,
            "unit": "ms",
            "extra": "min 889.95ms, stddev 7.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 800.31,
            "unit": "ms",
            "extra": "min 792.39ms, stddev 6.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 33.48,
            "unit": "ms",
            "extra": "min 32.38ms, stddev 2.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.56,
            "unit": "ms",
            "extra": "min 1.48ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1230.93,
            "unit": "ms",
            "extra": "min 1221.78ms, stddev 13.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 710.67,
            "unit": "ms",
            "extra": "min 627.11ms, stddev 195.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "56af4f4f25bd45dc411f1599d8795cea60d14b95",
          "message": "Merge pull request #13299 from yabirgb/linting\n\nBump linting and multi-thread mypy",
          "timestamp": "2026-10-06T16:56:41Z",
          "url": "https://github.com/rotki/rotki/commit/56af4f4f25bd45dc411f1599d8795cea60d14b95"
        },
        "date": 1791358790945,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2509.83,
            "unit": "ms",
            "extra": "min 2461.31ms, stddev 1751.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1391.32,
            "unit": "ms",
            "extra": "min 1383.84ms, stddev 577.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.4,
            "unit": "ms",
            "extra": "min 7.19ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.6,
            "unit": "ms",
            "extra": "min 41.06ms, stddev 0.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.56,
            "unit": "ms",
            "extra": "min 2.48ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.22,
            "unit": "ms",
            "extra": "min 125.07ms, stddev 1.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.51,
            "unit": "ms",
            "extra": "min 87.61ms, stddev 0.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2456.8,
            "unit": "ms",
            "extra": "min 2453.74ms, stddev 24.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1649.43,
            "unit": "ms",
            "extra": "min 1632.91ms, stddev 13.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 960,
            "unit": "ms",
            "extra": "min 952.34ms, stddev 3.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 961.68,
            "unit": "ms",
            "extra": "min 950.9ms, stddev 5.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1065.92,
            "unit": "ms",
            "extra": "min 1059.56ms, stddev 3.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 944.07,
            "unit": "ms",
            "extra": "min 937.09ms, stddev 4.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.45,
            "unit": "ms",
            "extra": "min 40.03ms, stddev 0.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.48,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.0ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1503.49,
            "unit": "ms",
            "extra": "min 1498.02ms, stddev 5.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 783.45,
            "unit": "ms",
            "extra": "min 782.07ms, stddev 2.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6447a5d9ec7362c3ddbc177f7b31ea9378f75ae3",
          "message": "Merge pull request #13309 from yabirgb/fix-fk",
          "timestamp": "2026-10-07T16:09:06Z",
          "url": "https://github.com/rotki/rotki/commit/6447a5d9ec7362c3ddbc177f7b31ea9378f75ae3"
        },
        "date": 1791446203050,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2618.51,
            "unit": "ms",
            "extra": "min 2616.72ms, stddev 1830.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1441.24,
            "unit": "ms",
            "extra": "min 1426.38ms, stddev 452.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.98,
            "unit": "ms",
            "extra": "min 7.51ms, stddev 0.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 44.71,
            "unit": "ms",
            "extra": "min 44.13ms, stddev 1.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.76,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 2.01ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 131.76,
            "unit": "ms",
            "extra": "min 127.76ms, stddev 2.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 91.92,
            "unit": "ms",
            "extra": "min 88.84ms, stddev 1.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2619.65,
            "unit": "ms",
            "extra": "min 2617.35ms, stddev 31.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1697.11,
            "unit": "ms",
            "extra": "min 1665.78ms, stddev 32.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 968.22,
            "unit": "ms",
            "extra": "min 967.37ms, stddev 1.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 971.26,
            "unit": "ms",
            "extra": "min 966.01ms, stddev 2.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1077.87,
            "unit": "ms",
            "extra": "min 1072.31ms, stddev 3.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 956.88,
            "unit": "ms",
            "extra": "min 956.31ms, stddev 2.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 46.94,
            "unit": "ms",
            "extra": "min 46.03ms, stddev 0.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.76,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.22,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1529.87,
            "unit": "ms",
            "extra": "min 1524.75ms, stddev 5.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 806.1,
            "unit": "ms",
            "extra": "min 792.0ms, stddev 7.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8d773508e1e552ef9b559526d3a7c9f7ebffb5d2",
          "message": "Merge pull request #13314 from yabirgb/feat/balance-divergence-data-issues\n\nFeat/balance divergence data issues",
          "timestamp": "2026-10-08T16:06:54Z",
          "url": "https://github.com/rotki/rotki/commit/8d773508e1e552ef9b559526d3a7c9f7ebffb5d2"
        },
        "date": 1791532498664,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2725.27,
            "unit": "ms",
            "extra": "min 2622.29ms, stddev 1938.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1453.24,
            "unit": "ms",
            "extra": "min 1426.09ms, stddev 494.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 8.42,
            "unit": "ms",
            "extra": "min 7.84ms, stddev 0.51ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 47.48,
            "unit": "ms",
            "extra": "min 45.6ms, stddev 1.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.84,
            "unit": "ms",
            "extra": "min 2.74ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.37,
            "unit": "ms",
            "extra": "min 2.27ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 136.65,
            "unit": "ms",
            "extra": "min 135.07ms, stddev 0.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 95.94,
            "unit": "ms",
            "extra": "min 92.52ms, stddev 2.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2515.24,
            "unit": "ms",
            "extra": "min 2511.25ms, stddev 34.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1656.65,
            "unit": "ms",
            "extra": "min 1640.03ms, stddev 16.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 982.5,
            "unit": "ms",
            "extra": "min 976.87ms, stddev 3.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 978.59,
            "unit": "ms",
            "extra": "min 977.75ms, stddev 2.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1084.28,
            "unit": "ms",
            "extra": "min 1076.91ms, stddev 4.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 968.27,
            "unit": "ms",
            "extra": "min 962.35ms, stddev 3.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 42.02,
            "unit": "ms",
            "extra": "min 41.28ms, stddev 0.51ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.52,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 1.98ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1525.17,
            "unit": "ms",
            "extra": "min 1513.16ms, stddev 8.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 795.44,
            "unit": "ms",
            "extra": "min 778.85ms, stddev 8.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yabir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "2783d11f0d35b4386b11bbf800cf78ade86c5723",
          "message": "Add support for staking on hyperliquid",
          "timestamp": "2026-10-08T12:07:59Z",
          "url": "https://github.com/rotki/rotki/commit/2783d11f0d35b4386b11bbf800cf78ade86c5723"
        },
        "date": 1791618040930,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2566.53,
            "unit": "ms",
            "extra": "min 2562.1ms, stddev 1821.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1292.64,
            "unit": "ms",
            "extra": "min 1261.3ms, stddev 445.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.33,
            "unit": "ms",
            "extra": "min 7.04ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 42.7,
            "unit": "ms",
            "extra": "min 41.06ms, stddev 0.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 128.53,
            "unit": "ms",
            "extra": "min 127.33ms, stddev 2.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 90.23,
            "unit": "ms",
            "extra": "min 88.97ms, stddev 0.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2571.29,
            "unit": "ms",
            "extra": "min 2563.65ms, stddev 23.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1544.27,
            "unit": "ms",
            "extra": "min 1529.16ms, stddev 18.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 967.32,
            "unit": "ms",
            "extra": "min 962.33ms, stddev 3.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 964.72,
            "unit": "ms",
            "extra": "min 962.24ms, stddev 2.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1073.68,
            "unit": "ms",
            "extra": "min 1065.86ms, stddev 4.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 953.14,
            "unit": "ms",
            "extra": "min 949.24ms, stddev 2.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 43.07,
            "unit": "ms",
            "extra": "min 41.06ms, stddev 1.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.48,
            "unit": "ms",
            "extra": "min 2.34ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1534.61,
            "unit": "ms",
            "extra": "min 1526.91ms, stddev 4.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 793.57,
            "unit": "ms",
            "extra": "min 786.64ms, stddev 3.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ied",
            "username": "izzetemredemir",
            "email": "11755605+izzetemredemir@users.noreply.github.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "20c089d1af8edc7f3a9eafc15c6eb698a29d1bd3",
          "message": "feat(frontend): add Turkish translation\n\nAdd a Turkish locale covering every key in en.json, offer it in the\nlanguage selector and keep Chromium's Turkish locale in the packaged\napp.",
          "timestamp": "2026-10-10T21:31:04Z",
          "url": "https://github.com/rotki/rotki/commit/20c089d1af8edc7f3a9eafc15c6eb698a29d1bd3"
        },
        "date": 1791704740852,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2462.24,
            "unit": "ms",
            "extra": "min 2456.73ms, stddev 1649.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1246.56,
            "unit": "ms",
            "extra": "min 1240.11ms, stddev 434.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.2,
            "unit": "ms",
            "extra": "min 6.99ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.38,
            "unit": "ms",
            "extra": "min 39.93ms, stddev 0.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.43,
            "unit": "ms",
            "extra": "min 2.32ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.7,
            "unit": "ms",
            "extra": "min 122.18ms, stddev 1.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.51,
            "unit": "ms",
            "extra": "min 86.32ms, stddev 0.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2471.97,
            "unit": "ms",
            "extra": "min 2456.79ms, stddev 30.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1495.88,
            "unit": "ms",
            "extra": "min 1494.09ms, stddev 11.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 956.81,
            "unit": "ms",
            "extra": "min 954.56ms, stddev 1.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 956.43,
            "unit": "ms",
            "extra": "min 954.0ms, stddev 1.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1065.17,
            "unit": "ms",
            "extra": "min 1061.78ms, stddev 1.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 944.41,
            "unit": "ms",
            "extra": "min 941.79ms, stddev 3.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.61,
            "unit": "ms",
            "extra": "min 40.22ms, stddev 0.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.28ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1509.43,
            "unit": "ms",
            "extra": "min 1503.87ms, stddev 4.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 780.69,
            "unit": "ms",
            "extra": "min 778.09ms, stddev 2.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ied",
            "username": "izzetemredemir",
            "email": "11755605+izzetemredemir@users.noreply.github.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "20c089d1af8edc7f3a9eafc15c6eb698a29d1bd3",
          "message": "feat(frontend): add Turkish translation\n\nAdd a Turkish locale covering every key in en.json, offer it in the\nlanguage selector and keep Chromium's Turkish locale in the packaged\napp.",
          "timestamp": "2026-10-10T21:31:04Z",
          "url": "https://github.com/rotki/rotki/commit/20c089d1af8edc7f3a9eafc15c6eb698a29d1bd3"
        },
        "date": 1791791602556,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2094.34,
            "unit": "ms",
            "extra": "min 2090.91ms, stddev 1533.21ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1134.19,
            "unit": "ms",
            "extra": "min 1119.37ms, stddev 386.98ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.4,
            "unit": "ms",
            "extra": "min 6.35ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 36.78,
            "unit": "ms",
            "extra": "min 35.71ms, stddev 0.68ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.37,
            "unit": "ms",
            "extra": "min 2.19ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.98,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 98.87,
            "unit": "ms",
            "extra": "min 96.69ms, stddev 10.66ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 66.66,
            "unit": "ms",
            "extra": "min 64.93ms, stddev 11.07ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2092.88,
            "unit": "ms",
            "extra": "min 2041.13ms, stddev 27.99ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1329.43,
            "unit": "ms",
            "extra": "min 1327.05ms, stddev 2.38ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 938.35,
            "unit": "ms",
            "extra": "min 937.11ms, stddev 3.27ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 936.68,
            "unit": "ms",
            "extra": "min 930.18ms, stddev 3.45ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1034.41,
            "unit": "ms",
            "extra": "min 1030.21ms, stddev 4.81ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 921.24,
            "unit": "ms",
            "extra": "min 920.45ms, stddev 3.82ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 37.4,
            "unit": "ms",
            "extra": "min 36.5ms, stddev 1.0ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.33ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.96,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1410.4,
            "unit": "ms",
            "extra": "min 1404.31ms, stddev 3.17ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 688.48,
            "unit": "ms",
            "extra": "min 685.99ms, stddev 2.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "383a623894d3dab1c865ea379ffc3f0e74126078",
          "message": "fix(frontend): warn on github 504 in link check (#13349)\n\nThe external link check failed the nightly run whenever GitHub answered\nits issue or release list with a 504, which clears on the next run and\nsays nothing about the link. A 504 from github.com is now a warning,\nprinted as a GitHub Actions annotation in CI. Any other host still fails\non a 504.\n\nThe check sends HEAD requests with a timeout. All links answer HEAD the\nsame way they answer GET.\n\nThe latest release lookup now checks the API status and runs inside the\nerror handling, so a rate-limited lookup counts as a failed link instead\nof dropping the link from the results.",
          "timestamp": "2026-10-13T08:14:20Z",
          "url": "https://github.com/rotki/rotki/commit/383a623894d3dab1c865ea379ffc3f0e74126078"
        },
        "date": 1791879436764,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2004.1,
            "unit": "ms",
            "extra": "min 1994.83ms, stddev 1418.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 987.93,
            "unit": "ms",
            "extra": "min 966.85ms, stddev 357.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.27,
            "unit": "ms",
            "extra": "min 5.16ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33.45,
            "unit": "ms",
            "extra": "min 32.79ms, stddev 0.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.85,
            "unit": "ms",
            "extra": "min 1.76ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.53,
            "unit": "ms",
            "extra": "min 1.41ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 85.3,
            "unit": "ms",
            "extra": "min 84.34ms, stddev 2.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 59.71,
            "unit": "ms",
            "extra": "min 59.29ms, stddev 36.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2047.07,
            "unit": "ms",
            "extra": "min 1941.42ms, stddev 60.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1219.92,
            "unit": "ms",
            "extra": "min 1178.79ms, stddev 116.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 813.71,
            "unit": "ms",
            "extra": "min 813.47ms, stddev 0.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 814.1,
            "unit": "ms",
            "extra": "min 813.53ms, stddev 2.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 900.21,
            "unit": "ms",
            "extra": "min 897.41ms, stddev 1.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 805.06,
            "unit": "ms",
            "extra": "min 802.38ms, stddev 1.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 35.58,
            "unit": "ms",
            "extra": "min 34.62ms, stddev 0.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.82ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.45ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1230.72,
            "unit": "ms",
            "extra": "min 1228.25ms, stddev 3.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 629.39,
            "unit": "ms",
            "extra": "min 608.7ms, stddev 21.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "80d073f052326217d8947c3a34eea511330fe976",
          "message": "Merge pull request #13352 from yabirgb/vcr-fixes\n\nFix for concurrency issues on playback",
          "timestamp": "2026-10-13T12:36:07Z",
          "url": "https://github.com/rotki/rotki/commit/80d073f052326217d8947c3a34eea511330fe976"
        },
        "date": 1791959856936,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2046.41,
            "unit": "ms",
            "extra": "min 1995.63ms, stddev 1387.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1175.83,
            "unit": "ms",
            "extra": "min 990.16ms, stddev 345.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.58,
            "unit": "ms",
            "extra": "min 5.45ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 35.2,
            "unit": "ms",
            "extra": "min 33.68ms, stddev 0.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.53,
            "unit": "ms",
            "extra": "min 1.39ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 87.76,
            "unit": "ms",
            "extra": "min 86.2ms, stddev 2.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 60.53,
            "unit": "ms",
            "extra": "min 59.15ms, stddev 1.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2097.47,
            "unit": "ms",
            "extra": "min 2046.29ms, stddev 23.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1260.04,
            "unit": "ms",
            "extra": "min 1212.67ms, stddev 31.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 822.15,
            "unit": "ms",
            "extra": "min 819.82ms, stddev 1.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 822.71,
            "unit": "ms",
            "extra": "min 821.51ms, stddev 2.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 907.99,
            "unit": "ms",
            "extra": "min 903.98ms, stddev 3.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 811.3,
            "unit": "ms",
            "extra": "min 810.06ms, stddev 0.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 36.59,
            "unit": "ms",
            "extra": "min 36.02ms, stddev 1.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1246.05,
            "unit": "ms",
            "extra": "min 1245.29ms, stddev 1.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 639.75,
            "unit": "ms",
            "extra": "min 623.23ms, stddev 35.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "80d073f052326217d8947c3a34eea511330fe976",
          "message": "Merge pull request #13352 from yabirgb/vcr-fixes\n\nFix for concurrency issues on playback",
          "timestamp": "2026-10-13T12:36:07Z",
          "url": "https://github.com/rotki/rotki/commit/80d073f052326217d8947c3a34eea511330fe976"
        },
        "date": 1792045154599,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1355.49,
            "unit": "ms",
            "extra": "min 1323.41ms, stddev 984.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 610.46,
            "unit": "ms",
            "extra": "min 608.48ms, stddev 298.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.6,
            "unit": "ms",
            "extra": "min 3.51ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 21.71,
            "unit": "ms",
            "extra": "min 21.62ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.25,
            "unit": "ms",
            "extra": "min 1.22ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 0.99,
            "unit": "ms",
            "extra": "min 0.96ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 56.46,
            "unit": "ms",
            "extra": "min 55.68ms, stddev 6.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 37.03,
            "unit": "ms",
            "extra": "min 36.29ms, stddev 23.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1323.16,
            "unit": "ms",
            "extra": "min 1323.13ms, stddev 225.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 780.12,
            "unit": "ms",
            "extra": "min 730.77ms, stddev 27.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 528.78,
            "unit": "ms",
            "extra": "min 526.86ms, stddev 1.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 526.87,
            "unit": "ms",
            "extra": "min 524.92ms, stddev 1.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 586.42,
            "unit": "ms",
            "extra": "min 584.9ms, stddev 1.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 521.78,
            "unit": "ms",
            "extra": "min 520.82ms, stddev 1.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 22.11,
            "unit": "ms",
            "extra": "min 21.85ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.27,
            "unit": "ms",
            "extra": "min 1.23ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 0.99,
            "unit": "ms",
            "extra": "min 0.96ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 787.07,
            "unit": "ms",
            "extra": "min 785.36ms, stddev 1.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 390.91,
            "unit": "ms",
            "extra": "min 386.09ms, stddev 3.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "1ed6d47e38664f30ae7a3ba8caac690753ea6d8f",
          "message": "feat(reports): stop a report while it generates\n\nThe progress screen gets a Stop generating button while the report's\ntask can be cancelled. It asks \"Stop it? It stays unfinished.\" in\nplace, with Keep running and Stop, the same question the task dock\nrow asks, and the question goes away if the report settles first.",
          "timestamp": "2026-10-15T18:39:07Z",
          "url": "https://github.com/rotki/rotki/commit/1ed6d47e38664f30ae7a3ba8caac690753ea6d8f"
        },
        "date": 1792131398682,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2515.65,
            "unit": "ms",
            "extra": "min 2456.39ms, stddev 1718.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1306.11,
            "unit": "ms",
            "extra": "min 1256.57ms, stddev 419.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.98,
            "unit": "ms",
            "extra": "min 6.95ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.14,
            "unit": "ms",
            "extra": "min 39.89ms, stddev 0.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.36,
            "unit": "ms",
            "extra": "min 2.3ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.28,
            "unit": "ms",
            "extra": "min 121.62ms, stddev 1.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.34,
            "unit": "ms",
            "extra": "min 85.35ms, stddev 1.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2460.5,
            "unit": "ms",
            "extra": "min 2453.52ms, stddev 30.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1499.05,
            "unit": "ms",
            "extra": "min 1491.42ms, stddev 4.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 955.02,
            "unit": "ms",
            "extra": "min 952.0ms, stddev 1.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 954.12,
            "unit": "ms",
            "extra": "min 951.43ms, stddev 1.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1059.46,
            "unit": "ms",
            "extra": "min 1056.09ms, stddev 2.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 938.27,
            "unit": "ms",
            "extra": "min 937.15ms, stddev 4.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.47,
            "unit": "ms",
            "extra": "min 39.68ms, stddev 0.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.41,
            "unit": "ms",
            "extra": "min 2.37ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1501.42,
            "unit": "ms",
            "extra": "min 1498.95ms, stddev 4.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 784.33,
            "unit": "ms",
            "extra": "min 778.12ms, stddev 4.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "3114ecdfd58234a0e7a82d2a637fb4e10af63dac",
          "message": "fix(ci): key the Rust warm caches like the Rust jobs\n\nrust-cache hashes every RUST* and CARGO* variable present at its step\ninto the key. The warm jobs set RUSTFLAGS at job level, so they saved\n...-7d36f67e-... while lint-colibri, lint-starling and\ntest-starling-windows, which set it only on their build steps, look\nfor ...-75c57f04-... and found nothing. RUSTFLAGS now sits on the warm\njobs' build steps too.",
          "timestamp": "2026-10-16T14:20:26Z",
          "url": "https://github.com/rotki/rotki/commit/3114ecdfd58234a0e7a82d2a637fb4e10af63dac"
        },
        "date": 1792216843549,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1522.12,
            "unit": "ms",
            "extra": "min 1482.75ms, stddev 1173.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 770.19,
            "unit": "ms",
            "extra": "min 644.71ms, stddev 298.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.16,
            "unit": "ms",
            "extra": "min 3.92ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 25.53,
            "unit": "ms",
            "extra": "min 25.44ms, stddev 0.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.5,
            "unit": "ms",
            "extra": "min 1.34ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.15,
            "unit": "ms",
            "extra": "min 1.05ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 61.43,
            "unit": "ms",
            "extra": "min 60.27ms, stddev 12.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 43.88,
            "unit": "ms",
            "extra": "min 42.46ms, stddev 8.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1533.59,
            "unit": "ms",
            "extra": "min 1482.35ms, stddev 22.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 795.37,
            "unit": "ms",
            "extra": "min 781.93ms, stddev 24.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 556.4,
            "unit": "ms",
            "extra": "min 552.98ms, stddev 8.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 553.56,
            "unit": "ms",
            "extra": "min 545.76ms, stddev 10.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 616.47,
            "unit": "ms",
            "extra": "min 607.0ms, stddev 5.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 546.4,
            "unit": "ms",
            "extra": "min 538.3ms, stddev 5.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 26.03,
            "unit": "ms",
            "extra": "min 25.51ms, stddev 0.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.44,
            "unit": "ms",
            "extra": "min 1.39ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.12,
            "unit": "ms",
            "extra": "min 1.04ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 829.57,
            "unit": "ms",
            "extra": "min 813.29ms, stddev 8.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 417.7,
            "unit": "ms",
            "extra": "min 407.16ms, stddev 8.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "3114ecdfd58234a0e7a82d2a637fb4e10af63dac",
          "message": "fix(ci): key the Rust warm caches like the Rust jobs\n\nrust-cache hashes every RUST* and CARGO* variable present at its step\ninto the key. The warm jobs set RUSTFLAGS at job level, so they saved\n...-7d36f67e-... while lint-colibri, lint-starling and\ntest-starling-windows, which set it only on their build steps, look\nfor ...-75c57f04-... and found nothing. RUSTFLAGS now sits on the warm\njobs' build steps too.",
          "timestamp": "2026-10-16T14:20:26Z",
          "url": "https://github.com/rotki/rotki/commit/3114ecdfd58234a0e7a82d2a637fb4e10af63dac"
        },
        "date": 1792304964379,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1993.99,
            "unit": "ms",
            "extra": "min 1949.63ms, stddev 1402.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1077.75,
            "unit": "ms",
            "extra": "min 993.02ms, stddev 359.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.37,
            "unit": "ms",
            "extra": "min 5.27ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33.01,
            "unit": "ms",
            "extra": "min 32.68ms, stddev 0.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.84,
            "unit": "ms",
            "extra": "min 1.73ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.45,
            "unit": "ms",
            "extra": "min 1.43ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 85.37,
            "unit": "ms",
            "extra": "min 84.85ms, stddev 0.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 59.78,
            "unit": "ms",
            "extra": "min 58.73ms, stddev 0.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1995.69,
            "unit": "ms",
            "extra": "min 1941.56ms, stddev 60.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1212.59,
            "unit": "ms",
            "extra": "min 1179.96ms, stddev 20.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 813.3,
            "unit": "ms",
            "extra": "min 810.74ms, stddev 6.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 813.94,
            "unit": "ms",
            "extra": "min 811.09ms, stddev 2.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 897.28,
            "unit": "ms",
            "extra": "min 895.59ms, stddev 3.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 804.7,
            "unit": "ms",
            "extra": "min 800.08ms, stddev 3.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.77,
            "unit": "ms",
            "extra": "min 32.66ms, stddev 0.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.96,
            "unit": "ms",
            "extra": "min 1.84ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.53ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1230.91,
            "unit": "ms",
            "extra": "min 1220.14ms, stddev 5.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 647.49,
            "unit": "ms",
            "extra": "min 608.26ms, stddev 27.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "3114ecdfd58234a0e7a82d2a637fb4e10af63dac",
          "message": "fix(ci): key the Rust warm caches like the Rust jobs\n\nrust-cache hashes every RUST* and CARGO* variable present at its step\ninto the key. The warm jobs set RUSTFLAGS at job level, so they saved\n...-7d36f67e-... while lint-colibri, lint-starling and\ntest-starling-windows, which set it only on their build steps, look\nfor ...-75c57f04-... and found nothing. RUSTFLAGS now sits on the warm\njobs' build steps too.",
          "timestamp": "2026-10-16T14:20:26Z",
          "url": "https://github.com/rotki/rotki/commit/3114ecdfd58234a0e7a82d2a637fb4e10af63dac"
        },
        "date": 1792392008256,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1791.63,
            "unit": "ms",
            "extra": "min 1690.66ms, stddev 1381.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 795.07,
            "unit": "ms",
            "extra": "min 719.85ms, stddev 337.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.01,
            "unit": "ms",
            "extra": "min 4.7ms, stddev 0.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 30.18,
            "unit": "ms",
            "extra": "min 28.47ms, stddev 1.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 2.16ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.52,
            "unit": "ms",
            "extra": "min 1.34ms, stddev 0.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 72.67,
            "unit": "ms",
            "extra": "min 70.62ms, stddev 3.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 48.13,
            "unit": "ms",
            "extra": "min 46.37ms, stddev 10.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1694.5,
            "unit": "ms",
            "extra": "min 1377.9ms, stddev 183.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 851.16,
            "unit": "ms",
            "extra": "min 814.91ms, stddev 34.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 575.33,
            "unit": "ms",
            "extra": "min 540.49ms, stddev 24.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 561.38,
            "unit": "ms",
            "extra": "min 546.43ms, stddev 19.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 620.36,
            "unit": "ms",
            "extra": "min 599.67ms, stddev 20.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 557.71,
            "unit": "ms",
            "extra": "min 546.53ms, stddev 17.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 24.42,
            "unit": "ms",
            "extra": "min 23.27ms, stddev 4.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.48,
            "unit": "ms",
            "extra": "min 1.26ms, stddev 0.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.08,
            "unit": "ms",
            "extra": "min 0.98ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 824.98,
            "unit": "ms",
            "extra": "min 811.39ms, stddev 44.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 419.79,
            "unit": "ms",
            "extra": "min 410.49ms, stddev 30.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "ce4136b5ecd7197c35d4e3f278723a6c39bd856c",
          "message": "test(frontend): fix Tailwind 4 class assertion\n\nThe negative assertion still looked for the v3 `!border-rui-error`\nname, which never exists under Tailwind 4, so it could not fail.",
          "timestamp": "2026-10-19T10:34:55Z",
          "url": "https://github.com/rotki/rotki/commit/ce4136b5ecd7197c35d4e3f278723a6c39bd856c"
        },
        "date": 1792477590249,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1635.23,
            "unit": "ms",
            "extra": "min 1573.11ms, stddev 1214.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 759.06,
            "unit": "ms",
            "extra": "min 687.01ms, stddev 379.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.52,
            "unit": "ms",
            "extra": "min 4.39ms, stddev 3.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 28,
            "unit": "ms",
            "extra": "min 26.42ms, stddev 1.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.58,
            "unit": "ms",
            "extra": "min 1.46ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.22,
            "unit": "ms",
            "extra": "min 1.07ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 67.31,
            "unit": "ms",
            "extra": "min 64.78ms, stddev 10.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 45.15,
            "unit": "ms",
            "extra": "min 44.01ms, stddev 21.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1646.63,
            "unit": "ms",
            "extra": "min 1585.16ms, stddev 42.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 840.78,
            "unit": "ms",
            "extra": "min 837.6ms, stddev 17.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 563.08,
            "unit": "ms",
            "extra": "min 553.99ms, stddev 6.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 566.94,
            "unit": "ms",
            "extra": "min 554.3ms, stddev 7.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 625.97,
            "unit": "ms",
            "extra": "min 613.85ms, stddev 9.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 563.03,
            "unit": "ms",
            "extra": "min 553.95ms, stddev 6.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 28.54,
            "unit": "ms",
            "extra": "min 27.55ms, stddev 1.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.77,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.23,
            "unit": "ms",
            "extra": "min 1.08ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 854.39,
            "unit": "ms",
            "extra": "min 820.79ms, stddev 17.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 440,
            "unit": "ms",
            "extra": "min 435.75ms, stddev 7.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "d24b9dcd4bc8e88687413addd5fd44c973dc6ea4",
          "message": "test(frontend): cap vitest workers at six\n\nEach vmThreads worker holds its own happy-dom context and module graph,\nso the default of one worker per core grows memory without making the\nrun faster. Locally (16 cores) the full suite peaked at 10 GB with 15\nworkers and 5.9 GB with six, in 84-94s against 100-104s.\n\nThe cap is also kept below the core count, so a 4-core CI runner still\ngets three workers as before.",
          "timestamp": "2026-10-20T07:46:32Z",
          "url": "https://github.com/rotki/rotki/commit/d24b9dcd4bc8e88687413addd5fd44c973dc6ea4"
        },
        "date": 1792564082723,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2579.85,
            "unit": "ms",
            "extra": "min 2566.07ms, stddev 1747.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1304.43,
            "unit": "ms",
            "extra": "min 1273.03ms, stddev 433.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.6,
            "unit": "ms",
            "extra": "min 7.46ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 44.11,
            "unit": "ms",
            "extra": "min 42.33ms, stddev 0.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.6,
            "unit": "ms",
            "extra": "min 2.5ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 129.01,
            "unit": "ms",
            "extra": "min 127.87ms, stddev 6.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 89.06,
            "unit": "ms",
            "extra": "min 88.86ms, stddev 0.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2576.46,
            "unit": "ms",
            "extra": "min 2516.37ms, stddev 45.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1541.87,
            "unit": "ms",
            "extra": "min 1532.12ms, stddev 9.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 970.06,
            "unit": "ms",
            "extra": "min 960.39ms, stddev 5.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 971.72,
            "unit": "ms",
            "extra": "min 962.99ms, stddev 5.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1078.25,
            "unit": "ms",
            "extra": "min 1069.79ms, stddev 4.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 957.03,
            "unit": "ms",
            "extra": "min 949.95ms, stddev 3.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 43.5,
            "unit": "ms",
            "extra": "min 42.61ms, stddev 1.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.58,
            "unit": "ms",
            "extra": "min 2.32ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1532.38,
            "unit": "ms",
            "extra": "min 1516.75ms, stddev 9.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 801.32,
            "unit": "ms",
            "extra": "min 783.84ms, stddev 10.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "471a45aff518fd0284fa1184c38d72a7513f1e52",
          "message": "chore(frontend): size lint workers by free memory\n\nEvery ESLint worker builds its own typescript-eslint programs for all\nthe tsconfig projects it meets, about 4 GiB each, so the fixed four\nworkers of `pnpm run lint` need ~15 GB. With other tools running that\nwas enough to exhaust a 54 GB machine.\n\n`scripts/lint.ts` now picks 1 to 4 workers from the memory free at\nstart, keeping the larger of 4 GiB and 20% of RAM free, and prints its\nchoice on stderr. A passed --concurrency wins; CI pins 4, so the CI\nstep is unchanged. Under a cgroup cap Node shrinks its default heap\nbelow what one worker needs, so the script raises a shrunk default to\n4 GiB and leaves a normal one alone.",
          "timestamp": "2026-10-21T14:27:47Z",
          "url": "https://github.com/rotki/rotki/commit/471a45aff518fd0284fa1184c38d72a7513f1e52"
        },
        "date": 1792650657574,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2668.09,
            "unit": "ms",
            "extra": "min 2620.51ms, stddev 1843.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1307.29,
            "unit": "ms",
            "extra": "min 1292.36ms, stddev 456.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 8.37,
            "unit": "ms",
            "extra": "min 8.23ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 47,
            "unit": "ms",
            "extra": "min 45.9ms, stddev 0.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.89,
            "unit": "ms",
            "extra": "min 2.7ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 135.98,
            "unit": "ms",
            "extra": "min 134.67ms, stddev 3.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 95.87,
            "unit": "ms",
            "extra": "min 94.01ms, stddev 1.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2669.37,
            "unit": "ms",
            "extra": "min 2618.04ms, stddev 30.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1555.5,
            "unit": "ms",
            "extra": "min 1538.64ms, stddev 13.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 980.79,
            "unit": "ms",
            "extra": "min 972.73ms, stddev 5.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 977.42,
            "unit": "ms",
            "extra": "min 975.95ms, stddev 4.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1089.22,
            "unit": "ms",
            "extra": "min 1081.27ms, stddev 4.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 962.79,
            "unit": "ms",
            "extra": "min 960.67ms, stddev 4.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 47.32,
            "unit": "ms",
            "extra": "min 44.82ms, stddev 1.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.68,
            "unit": "ms",
            "extra": "min 2.52ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.2,
            "unit": "ms",
            "extra": "min 2.18ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1541.74,
            "unit": "ms",
            "extra": "min 1536.55ms, stddev 3.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 816.55,
            "unit": "ms",
            "extra": "min 809.16ms, stddev 3.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "9fe8d74188b9d0613db94e7381bcdc4b537203eb",
          "message": "ci: retry the cassette PR lookup on API errors\n\nThe commits/{sha}/pulls endpoint intermittently answers a 500 with an\nempty body for a large merge commit, which failed the whole run on\nthe first attempt. Retry errors like empty answers, and fail only\nwhen no attempt got through.",
          "timestamp": "2026-10-22T16:40:17Z",
          "url": "https://github.com/rotki/rotki/commit/9fe8d74188b9d0613db94e7381bcdc4b537203eb"
        },
        "date": 1792736769202,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1784.98,
            "unit": "ms",
            "extra": "min 1782.77ms, stddev 1327.34ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 979.68,
            "unit": "ms",
            "extra": "min 959.48ms, stddev 341.78ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.57,
            "unit": "ms",
            "extra": "min 5.44ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 31.99,
            "unit": "ms",
            "extra": "min 31.53ms, stddev 0.29ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.7,
            "unit": "ms",
            "extra": "min 1.58ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 82.73,
            "unit": "ms",
            "extra": "min 82.4ms, stddev 0.35ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 56.46,
            "unit": "ms",
            "extra": "min 56.25ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1808.92,
            "unit": "ms",
            "extra": "min 1785.52ms, stddev 25.75ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1161.14,
            "unit": "ms",
            "extra": "min 1151.38ms, stddev 6.0ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 810.5,
            "unit": "ms",
            "extra": "min 809.41ms, stddev 2.42ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 811.1,
            "unit": "ms",
            "extra": "min 805.28ms, stddev 3.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 900.35,
            "unit": "ms",
            "extra": "min 897.43ms, stddev 3.18ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 802.14,
            "unit": "ms",
            "extra": "min 800.09ms, stddev 1.79ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.65,
            "unit": "ms",
            "extra": "min 32.18ms, stddev 0.28ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 1.98ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.76,
            "unit": "ms",
            "extra": "min 1.63ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1222.2,
            "unit": "ms",
            "extra": "min 1217.95ms, stddev 5.37ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 612.1,
            "unit": "ms",
            "extra": "min 592.68ms, stddev 16.35ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "6cd6a9e029830b2495218dd7f69da4ec502e9cf5",
          "message": "fix(frontend): leave ignored assets out of manual totals\n\nmanualBalanceByLocation summed every manual balance, so a location's\ntotal in balancesByLocation (premium byLocation, global search)\nincluded ignored assets that net worth and the tables leave out.",
          "timestamp": "2026-10-23T14:41:09Z",
          "url": "https://github.com/rotki/rotki/commit/6cd6a9e029830b2495218dd7f69da4ec502e9cf5"
        },
        "date": 1792822885039,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2564.57,
            "unit": "ms",
            "extra": "min 2513.89ms, stddev 1745.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1281.19,
            "unit": "ms",
            "extra": "min 1260.63ms, stddev 448.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.48,
            "unit": "ms",
            "extra": "min 7.0ms, stddev 0.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 44.14,
            "unit": "ms",
            "extra": "min 43.28ms, stddev 0.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.68,
            "unit": "ms",
            "extra": "min 2.58ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 2.01ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 130.41,
            "unit": "ms",
            "extra": "min 128.32ms, stddev 1.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 90.74,
            "unit": "ms",
            "extra": "min 88.55ms, stddev 1.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2511.66,
            "unit": "ms",
            "extra": "min 2400.67ms, stddev 60.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1528.44,
            "unit": "ms",
            "extra": "min 1492.43ms, stddev 17.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 964.97,
            "unit": "ms",
            "extra": "min 950.99ms, stddev 9.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 967.06,
            "unit": "ms",
            "extra": "min 949.97ms, stddev 10.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1074.32,
            "unit": "ms",
            "extra": "min 1055.87ms, stddev 10.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 941.45,
            "unit": "ms",
            "extra": "min 936.22ms, stddev 8.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.22,
            "unit": "ms",
            "extra": "min 40.06ms, stddev 2.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.39,
            "unit": "ms",
            "extra": "min 2.38ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1493.93,
            "unit": "ms",
            "extra": "min 1489.81ms, stddev 17.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 782.87,
            "unit": "ms",
            "extra": "min 777.13ms, stddev 9.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "6cd6a9e029830b2495218dd7f69da4ec502e9cf5",
          "message": "fix(frontend): leave ignored assets out of manual totals\n\nmanualBalanceByLocation summed every manual balance, so a location's\ntotal in balancesByLocation (premium byLocation, global search)\nincluded ignored assets that net worth and the tables leave out.",
          "timestamp": "2026-10-23T14:41:09Z",
          "url": "https://github.com/rotki/rotki/commit/6cd6a9e029830b2495218dd7f69da4ec502e9cf5"
        },
        "date": 1792910410384,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2508.28,
            "unit": "ms",
            "extra": "min 2461.7ms, stddev 1688.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1246.21,
            "unit": "ms",
            "extra": "min 1239.3ms, stddev 436.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.15,
            "unit": "ms",
            "extra": "min 6.9ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.85,
            "unit": "ms",
            "extra": "min 40.45ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.39,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 122.75,
            "unit": "ms",
            "extra": "min 122.66ms, stddev 1.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.75,
            "unit": "ms",
            "extra": "min 85.99ms, stddev 0.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2454.67,
            "unit": "ms",
            "extra": "min 2406.12ms, stddev 27.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1500.44,
            "unit": "ms",
            "extra": "min 1491.76ms, stddev 6.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 955.32,
            "unit": "ms",
            "extra": "min 954.32ms, stddev 1.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 957.35,
            "unit": "ms",
            "extra": "min 953.82ms, stddev 2.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1064.32,
            "unit": "ms",
            "extra": "min 1061.4ms, stddev 2.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 945.91,
            "unit": "ms",
            "extra": "min 944.38ms, stddev 1.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.53,
            "unit": "ms",
            "extra": "min 39.93ms, stddev 0.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.45,
            "unit": "ms",
            "extra": "min 2.4ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1509.52,
            "unit": "ms",
            "extra": "min 1500.52ms, stddev 4.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 787.45,
            "unit": "ms",
            "extra": "min 780.6ms, stddev 3.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "6cd6a9e029830b2495218dd7f69da4ec502e9cf5",
          "message": "fix(frontend): leave ignored assets out of manual totals\n\nmanualBalanceByLocation summed every manual balance, so a location's\ntotal in balancesByLocation (premium byLocation, global search)\nincluded ignored assets that net worth and the tables leave out.",
          "timestamp": "2026-10-23T14:41:09Z",
          "url": "https://github.com/rotki/rotki/commit/6cd6a9e029830b2495218dd7f69da4ec502e9cf5"
        },
        "date": 1792997351673,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1584.74,
            "unit": "ms",
            "extra": "min 1426.76ms, stddev 1109.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 720.55,
            "unit": "ms",
            "extra": "min 626.49ms, stddev 333.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.11,
            "unit": "ms",
            "extra": "min 3.76ms, stddev 0.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 24.31,
            "unit": "ms",
            "extra": "min 22.09ms, stddev 3.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.43,
            "unit": "ms",
            "extra": "min 1.26ms, stddev 0.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.13,
            "unit": "ms",
            "extra": "min 1.01ms, stddev 0.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 56.68,
            "unit": "ms",
            "extra": "min 55.86ms, stddev 2.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 41.14,
            "unit": "ms",
            "extra": "min 38.07ms, stddev 2.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1459.44,
            "unit": "ms",
            "extra": "min 1323.39ms, stddev 114.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 784.5,
            "unit": "ms",
            "extra": "min 749.31ms, stddev 42.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 566.5,
            "unit": "ms",
            "extra": "min 528.26ms, stddev 28.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 559.49,
            "unit": "ms",
            "extra": "min 527.75ms, stddev 31.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 592.51,
            "unit": "ms",
            "extra": "min 585.55ms, stddev 34.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 530.26,
            "unit": "ms",
            "extra": "min 522.88ms, stddev 33.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 23.19,
            "unit": "ms",
            "extra": "min 22.15ms, stddev 5.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.46,
            "unit": "ms",
            "extra": "min 1.36ms, stddev 0.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.15,
            "unit": "ms",
            "extra": "min 1.1ms, stddev 0.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 794.79,
            "unit": "ms",
            "extra": "min 788.23ms, stddev 59.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 405.4,
            "unit": "ms",
            "extra": "min 397.31ms, stddev 36.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "4bb126b7216fb48c91fa73ee79646c010ed103d9",
          "message": "feat(frontend): redesign balance divergence view\n\nShow the divergence search result as a comparison table: the last\nmatching and first diverged events side by side, with dates, the\nsearch window between them (rounded gap, block range), tracked and\non-chain values with the differing digits highlighted, and the\ndifference marked as a match or a drift.\n\nThe data issue drawer lays balance mismatches and negative balances\nout as value tiles instead of a sentence, moves the account, location\nand asset into the header, and tightens the spacing between sections.",
          "timestamp": "2026-10-27T22:51:06Z",
          "url": "https://github.com/rotki/rotki/commit/4bb126b7216fb48c91fa73ee79646c010ed103d9"
        },
        "date": 1793171771341,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1887.32,
            "unit": "ms",
            "extra": "min 1886.89ms, stddev 1381.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 949.11,
            "unit": "ms",
            "extra": "min 934.93ms, stddev 367.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.25,
            "unit": "ms",
            "extra": "min 5.19ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.28,
            "unit": "ms",
            "extra": "min 31.97ms, stddev 0.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.87,
            "unit": "ms",
            "extra": "min 1.73ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.53,
            "unit": "ms",
            "extra": "min 1.41ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 84.04,
            "unit": "ms",
            "extra": "min 83.48ms, stddev 2.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.59,
            "unit": "ms",
            "extra": "min 57.75ms, stddev 0.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1887.55,
            "unit": "ms",
            "extra": "min 1886.58ms, stddev 23.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1157.96,
            "unit": "ms",
            "extra": "min 1146.51ms, stddev 9.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 809.81,
            "unit": "ms",
            "extra": "min 809.33ms, stddev 1.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 809.79,
            "unit": "ms",
            "extra": "min 807.8ms, stddev 1.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 894.24,
            "unit": "ms",
            "extra": "min 891.77ms, stddev 2.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 799.02,
            "unit": "ms",
            "extra": "min 796.62ms, stddev 1.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.36,
            "unit": "ms",
            "extra": "min 31.98ms, stddev 0.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.87,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.58,
            "unit": "ms",
            "extra": "min 1.52ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1219.47,
            "unit": "ms",
            "extra": "min 1216.12ms, stddev 2.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 610.87,
            "unit": "ms",
            "extra": "min 606.3ms, stddev 9.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "79260cce22ea7dee68fde7b19bc650aaa8f561fb",
          "message": "fix(frontend): name an unreachable backend in tasks\n\nA task whose request got no response showed ofetch's raw request\nline in its failure strip. useNativeTask dropped the thrown error\nwhen the run rejected, and isUnreachable only looked through a\nRequestFailed. Keep the thrown error as the TaskFailed cause and\nlet isUnreachable read it.",
          "timestamp": "2026-10-28T16:27:17Z",
          "url": "https://github.com/rotki/rotki/commit/79260cce22ea7dee68fde7b19bc650aaa8f561fb"
        },
        "date": 1793259416736,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1939.82,
            "unit": "ms",
            "extra": "min 1888.82ms, stddev 1432.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 970.94,
            "unit": "ms",
            "extra": "min 940.42ms, stddev 371.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.36,
            "unit": "ms",
            "extra": "min 5.2ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33.63,
            "unit": "ms",
            "extra": "min 33.32ms, stddev 0.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.77ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.56,
            "unit": "ms",
            "extra": "min 1.45ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 84.36,
            "unit": "ms",
            "extra": "min 83.36ms, stddev 3.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 59.92,
            "unit": "ms",
            "extra": "min 57.99ms, stddev 6.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1942.16,
            "unit": "ms",
            "extra": "min 1890.72ms, stddev 22.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1153.18,
            "unit": "ms",
            "extra": "min 1150.3ms, stddev 5.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 811.02,
            "unit": "ms",
            "extra": "min 808.63ms, stddev 3.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 811.34,
            "unit": "ms",
            "extra": "min 805.74ms, stddev 3.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 897.53,
            "unit": "ms",
            "extra": "min 891.66ms, stddev 5.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 798.13,
            "unit": "ms",
            "extra": "min 794.41ms, stddev 4.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.62,
            "unit": "ms",
            "extra": "min 32.36ms, stddev 1.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.8ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.54,
            "unit": "ms",
            "extra": "min 1.42ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1214.8,
            "unit": "ms",
            "extra": "min 1208.46ms, stddev 5.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 611.94,
            "unit": "ms",
            "extra": "min 605.83ms, stddev 7.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a621d9509a1914f0961408fbb2cd52dfd50e585c",
          "message": "Fix BlockCypher transaction checkpoints (#13487)\n\nUse the chain height observed before address queries as a shared checkpoint so inactive batches do not stall progress or fragment future queries.\n\nCap checkpoints below timestamp-excluded or failed transactions so later refreshes can retry them. Preserve the prior checkpoint when a failed transaction has no usable block height.\n\nAdd regression coverage for inactive batches, mid-query blocks, timestamp exclusions, processing failures, and successful retries. Consolidate the original batching and decode-retry tests, making the mixed-refresh case fetch a genuinely new transaction.\n\nMock the chain-height endpoint in the API test without re-recording cassettes.\n\nFollow-up to the PR review comment: https://github.com/rotki/rotki/pull/13282#issuecomment-6494753643",
          "timestamp": "2026-10-29T12:17:38Z",
          "url": "https://github.com/rotki/rotki/commit/a621d9509a1914f0961408fbb2cd52dfd50e585c"
        },
        "date": 1793345974595,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1532.69,
            "unit": "ms",
            "extra": "min 1482.45ms, stddev 1188.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 734.27,
            "unit": "ms",
            "extra": "min 660.78ms, stddev 320.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.16,
            "unit": "ms",
            "extra": "min 3.95ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 25.74,
            "unit": "ms",
            "extra": "min 24.22ms, stddev 0.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.37ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.2,
            "unit": "ms",
            "extra": "min 0.97ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 62.35,
            "unit": "ms",
            "extra": "min 61.4ms, stddev 2.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 42.17,
            "unit": "ms",
            "extra": "min 40.62ms, stddev 1.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1585.14,
            "unit": "ms",
            "extra": "min 1482.04ms, stddev 97.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 820.04,
            "unit": "ms",
            "extra": "min 780.12ms, stddev 17.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 584.68,
            "unit": "ms",
            "extra": "min 567.36ms, stddev 9.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 577.38,
            "unit": "ms",
            "extra": "min 573.12ms, stddev 3.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 644.42,
            "unit": "ms",
            "extra": "min 627.61ms, stddev 11.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 563.48,
            "unit": "ms",
            "extra": "min 556.84ms, stddev 7.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 25.44,
            "unit": "ms",
            "extra": "min 23.67ms, stddev 1.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.53,
            "unit": "ms",
            "extra": "min 1.34ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.1,
            "unit": "ms",
            "extra": "min 1.02ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 862.22,
            "unit": "ms",
            "extra": "min 838.92ms, stddev 13.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 434.17,
            "unit": "ms",
            "extra": "min 426.45ms, stddev 6.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "be82055e7006b01f3230a3a43db79478ec8034cf",
          "message": "ci: publish benchmark data through a GitHub App\n\nThe nightly benchmark jobs pushed to rotki/benchmark-data with\nBENCHMARK_DATA_TOKEN, a repository-level personal access token. It\nbelongs to one maintainer, its kind and expiry are unknown, and zizmor\nflags it three times as secrets-outside-env.\n\nThe benchmark jobs now only upload their datapoints as artifacts and\nneed no credentials, since benchmark-data is public. A new publish job\nin the benchmarks environment, which admits develop only, mints a\none-hour token from the rotki-benchmark-data app (contents write on\nbenchmark-data alone) and pushes the four series. It runs no repository\ncode. The benchmark jobs therefore run again from any ref or fork, and\nno longer need to be serialized.",
          "timestamp": "2026-10-30T13:46:06Z",
          "url": "https://github.com/rotki/rotki/commit/be82055e7006b01f3230a3a43db79478ec8034cf"
        },
        "date": 1793368502718,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2616.62,
            "unit": "ms",
            "extra": "min 2515.34ms, stddev 1866.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1267.04,
            "unit": "ms",
            "extra": "min 1257.55ms, stddev 476.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.56,
            "unit": "ms",
            "extra": "min 7.3ms, stddev 0.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 45.55,
            "unit": "ms",
            "extra": "min 43.48ms, stddev 1.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.76,
            "unit": "ms",
            "extra": "min 2.72ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.24,
            "unit": "ms",
            "extra": "min 125.96ms, stddev 2.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 89.34,
            "unit": "ms",
            "extra": "min 88.41ms, stddev 1.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2512.25,
            "unit": "ms",
            "extra": "min 2463.44ms, stddev 28.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1527.09,
            "unit": "ms",
            "extra": "min 1493.08ms, stddev 18.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 963.12,
            "unit": "ms",
            "extra": "min 957.98ms, stddev 8.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 963.59,
            "unit": "ms",
            "extra": "min 961.11ms, stddev 2.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1070.04,
            "unit": "ms",
            "extra": "min 1066.05ms, stddev 4.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 950.04,
            "unit": "ms",
            "extra": "min 944.31ms, stddev 4.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 43.04,
            "unit": "ms",
            "extra": "min 41.32ms, stddev 1.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1518.73,
            "unit": "ms",
            "extra": "min 1515.07ms, stddev 5.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 795.42,
            "unit": "ms",
            "extra": "min 791.31ms, stddev 4.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "4e58e80b0dfe1946320886d84664794c20b7e2e6",
          "message": "feat(frontend): offer CSV import in add dialog\n\nUsers looking to add many accounts open the Add account dialog and\nnever find the CSV import, which lives only in the page menu.\n\nThe address form now shows an \"Import from CSV\" button on the \"Add\nmultiple addresses\" row, in add mode only. Clicking it closes the\nadd dialog and opens the existing import dialog, whose open state is\nnow shared so both entry points reach the one mounted dialog.",
          "timestamp": "2026-10-30T16:36:02Z",
          "url": "https://github.com/rotki/rotki/commit/4e58e80b0dfe1946320886d84664794c20b7e2e6"
        },
        "date": 1793431668425,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1375.86,
            "unit": "ms",
            "extra": "min 1324.49ms, stddev 1181.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 607.65,
            "unit": "ms",
            "extra": "min 601.71ms, stddev 600.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.78,
            "unit": "ms",
            "extra": "min 3.67ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 22.27,
            "unit": "ms",
            "extra": "min 21.98ms, stddev 0.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.36,
            "unit": "ms",
            "extra": "min 1.27ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.08,
            "unit": "ms",
            "extra": "min 0.97ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 57.12,
            "unit": "ms",
            "extra": "min 56.83ms, stddev 0.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 37.71,
            "unit": "ms",
            "extra": "min 37.68ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1373.8,
            "unit": "ms",
            "extra": "min 1323.67ms, stddev 28.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 732.29,
            "unit": "ms",
            "extra": "min 725.91ms, stddev 22.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 534.82,
            "unit": "ms",
            "extra": "min 529.15ms, stddev 3.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 530.67,
            "unit": "ms",
            "extra": "min 525.85ms, stddev 3.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 586.69,
            "unit": "ms",
            "extra": "min 585.92ms, stddev 2.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 523.12,
            "unit": "ms",
            "extra": "min 521.02ms, stddev 2.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 22.41,
            "unit": "ms",
            "extra": "min 22.27ms, stddev 0.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.31,
            "unit": "ms",
            "extra": "min 1.28ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 0.99,
            "unit": "ms",
            "extra": "min 0.97ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 791.97,
            "unit": "ms",
            "extra": "min 787.58ms, stddev 3.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 402.71,
            "unit": "ms",
            "extra": "min 390.22ms, stddev 6.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "69226c02a98d67118bd410631a712d5193ef94b2",
          "message": "fix(frontend): keep calendar right on month ends\n\nMonth navigation from the 31st clamps the visible day (Oct 31 goes to\nNov 30, then back to Oct 30), and two checks compared the visible day\nwith another day:\n\n- The selected day's events kept a deleted event, because an empty list\n  was ignored whenever the selected day differed from the visible day.\n  It is now ignored only while another month is visible.\n- Today stayed enabled after returning to the current month. It is now\n  disabled when the current month is visible and today is selected.",
          "timestamp": "2026-10-31T17:53:15Z",
          "url": "https://github.com/rotki/rotki/commit/69226c02a98d67118bd410631a712d5193ef94b2"
        },
        "date": 1793520050567,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2618.11,
            "unit": "ms",
            "extra": "min 2562.7ms, stddev 1774.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1248.83,
            "unit": "ms",
            "extra": "min 1239.08ms, stddev 478.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.49,
            "unit": "ms",
            "extra": "min 7.12ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.4,
            "unit": "ms",
            "extra": "min 40.01ms, stddev 1.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.43,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.98,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.8,
            "unit": "ms",
            "extra": "min 120.83ms, stddev 2.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.65,
            "unit": "ms",
            "extra": "min 86.79ms, stddev 1.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2561.89,
            "unit": "ms",
            "extra": "min 2511.72ms, stddev 30.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1487.59,
            "unit": "ms",
            "extra": "min 1478.4ms, stddev 19.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 961.84,
            "unit": "ms",
            "extra": "min 957.85ms, stddev 5.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 964.89,
            "unit": "ms",
            "extra": "min 959.4ms, stddev 4.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1072.99,
            "unit": "ms",
            "extra": "min 1066.84ms, stddev 5.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 952.51,
            "unit": "ms",
            "extra": "min 944.76ms, stddev 5.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.48,
            "unit": "ms",
            "extra": "min 40.07ms, stddev 1.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.43ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1511.53,
            "unit": "ms",
            "extra": "min 1502.21ms, stddev 6.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 788.89,
            "unit": "ms",
            "extra": "min 784.22ms, stddev 5.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "69226c02a98d67118bd410631a712d5193ef94b2",
          "message": "fix(frontend): keep calendar right on month ends\n\nMonth navigation from the 31st clamps the visible day (Oct 31 goes to\nNov 30, then back to Oct 30), and two checks compared the visible day\nwith another day:\n\n- The selected day's events kept a deleted event, because an empty list\n  was ignored whenever the selected day differed from the visible day.\n  It is now ignored only while another month is visible.\n- Today stayed enabled after returning to the current month. It is now\n  disabled when the current month is visible and today is selected.",
          "timestamp": "2026-10-31T17:53:15Z",
          "url": "https://github.com/rotki/rotki/commit/69226c02a98d67118bd410631a712d5193ef94b2"
        },
        "date": 1793606743650,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1990.2,
            "unit": "ms",
            "extra": "min 1939.36ms, stddev 1401.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 945.88,
            "unit": "ms",
            "extra": "min 940.03ms, stddev 363.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.27,
            "unit": "ms",
            "extra": "min 5.13ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.66,
            "unit": "ms",
            "extra": "min 31.95ms, stddev 0.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.76,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.42,
            "unit": "ms",
            "extra": "min 1.38ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 83.98,
            "unit": "ms",
            "extra": "min 83.0ms, stddev 1.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.47,
            "unit": "ms",
            "extra": "min 58.22ms, stddev 0.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1940.27,
            "unit": "ms",
            "extra": "min 1887.69ms, stddev 48.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1175.78,
            "unit": "ms",
            "extra": "min 1146.4ms, stddev 23.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 812.01,
            "unit": "ms",
            "extra": "min 807.6ms, stddev 2.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 811.62,
            "unit": "ms",
            "extra": "min 806.55ms, stddev 3.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 895.82,
            "unit": "ms",
            "extra": "min 893.03ms, stddev 1.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 799.88,
            "unit": "ms",
            "extra": "min 797.58ms, stddev 2.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 33.66,
            "unit": "ms",
            "extra": "min 32.48ms, stddev 1.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.41ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1221.7,
            "unit": "ms",
            "extra": "min 1219.8ms, stddev 2.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 615.78,
            "unit": "ms",
            "extra": "min 604.81ms, stddev 5.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "093f66701650b61762754ea10c7cdd319f095bfa",
          "message": "fix(frontend): shorten location rows without a path\n\nThe location picker gave every option 64px (48 dense) so an option could\nshow its parent path on a second line. Most lists have no paths, so every\nrow carried empty space. Rows now use the tall height only when some\noption in the list has a path, and the single-line 52px (36 dense)\notherwise.",
          "timestamp": "2026-11-02T14:58:10Z",
          "url": "https://github.com/rotki/rotki/commit/093f66701650b61762754ea10c7cdd319f095bfa"
        },
        "date": 1793694548315,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2456.87,
            "unit": "ms",
            "extra": "min 2409.3ms, stddev 1688.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1230.68,
            "unit": "ms",
            "extra": "min 1224.22ms, stddev 421.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.7,
            "unit": "ms",
            "extra": "min 6.54ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.93,
            "unit": "ms",
            "extra": "min 39.44ms, stddev 0.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.34,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.64,
            "unit": "ms",
            "extra": "min 120.23ms, stddev 1.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.37,
            "unit": "ms",
            "extra": "min 86.06ms, stddev 0.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2406.11,
            "unit": "ms",
            "extra": "min 2404.62ms, stddev 26.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1464.33,
            "unit": "ms",
            "extra": "min 1458.59ms, stddev 13.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 979.53,
            "unit": "ms",
            "extra": "min 976.87ms, stddev 2.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 977.43,
            "unit": "ms",
            "extra": "min 976.41ms, stddev 2.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1085.24,
            "unit": "ms",
            "extra": "min 1084.01ms, stddev 0.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 966.11,
            "unit": "ms",
            "extra": "min 965.56ms, stddev 4.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.2,
            "unit": "ms",
            "extra": "min 39.47ms, stddev 0.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.46,
            "unit": "ms",
            "extra": "min 2.33ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 3287.17,
            "unit": "ms",
            "extra": "min 3277.46ms, stddev 9.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 784.83,
            "unit": "ms",
            "extra": "min 778.08ms, stddev 3.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "c08836ffe25513d6ac4aace9e1aa1b297e9cc18a",
          "message": "refactor(frontend): keep bank balances apart\n\nBank balances now live in their own store source, per connection, instead\nof a banks key in the exchange balance map. The location-wide views read\nthem as one derived banks location, so they still count with the exchange\nsource and the isBank filters on the exchange paths are gone. Prices now\nupdate the bank balances and accounts too.\n\nAlso from the frontend review:\n- bank balance queries get their own lane instead of the exchange one\n- a full refresh keeps the last balances of a bank waiting on a TAN, and\n  a removed connection's balances are dropped when it is removed\n- refreshing one bank no longer locks the others or the full refresh\n- suggested connection names are unique across every bank, and the\n  manual FinTS option clears a name it suggested\n- bank amounts use their currency's decimals\n- AssetBalances takes its display options, the amount format included,\n  as one prop\n- BankConnectionState is an as-const object\n- drop the unused directory search",
          "timestamp": "2026-11-03T19:39:07Z",
          "url": "https://github.com/rotki/rotki/commit/c08836ffe25513d6ac4aace9e1aa1b297e9cc18a"
        },
        "date": 1793779065313,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2096.25,
            "unit": "ms",
            "extra": "min 2039.61ms, stddev 1576.0ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1145.51,
            "unit": "ms",
            "extra": "min 1086.69ms, stddev 381.77ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.86,
            "unit": "ms",
            "extra": "min 5.8ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 35.85,
            "unit": "ms",
            "extra": "min 35.38ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.25,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.87,
            "unit": "ms",
            "extra": "min 1.73ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 95.7,
            "unit": "ms",
            "extra": "min 95.32ms, stddev 1.84ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 64.93,
            "unit": "ms",
            "extra": "min 64.46ms, stddev 1.44ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2041.61,
            "unit": "ms",
            "extra": "min 2040.51ms, stddev 22.78ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1315.48,
            "unit": "ms",
            "extra": "min 1310.58ms, stddev 3.32ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 958.82,
            "unit": "ms",
            "extra": "min 954.93ms, stddev 3.57ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 956.06,
            "unit": "ms",
            "extra": "min 953.73ms, stddev 3.82ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1057.18,
            "unit": "ms",
            "extra": "min 1053.12ms, stddev 3.82ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 944.61,
            "unit": "ms",
            "extra": "min 942.8ms, stddev 4.32ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 36.46,
            "unit": "ms",
            "extra": "min 35.68ms, stddev 0.4ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.36,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 3134.78,
            "unit": "ms",
            "extra": "min 3125.6ms, stddev 4.51ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 688.37,
            "unit": "ms",
            "extra": "min 687.05ms, stddev 1.66ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "cb99a1b4a2173c0ae81ae1bfcbb7efbd79c7393c",
          "message": "fix: update Gnosis Pay safe admin expectation",
          "timestamp": "2026-11-05T07:14:19Z",
          "url": "https://github.com/rotki/rotki/commit/cb99a1b4a2173c0ae81ae1bfcbb7efbd79c7393c"
        },
        "date": 1793866967799,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1791.83,
            "unit": "ms",
            "extra": "min 1739.65ms, stddev 1377.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 782.34,
            "unit": "ms",
            "extra": "min 711.67ms, stddev 329.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.18,
            "unit": "ms",
            "extra": "min 4.33ms, stddev 0.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 30.21,
            "unit": "ms",
            "extra": "min 29.61ms, stddev 1.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.49,
            "unit": "ms",
            "extra": "min 1.18ms, stddev 0.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 73.12,
            "unit": "ms",
            "extra": "min 70.57ms, stddev 3.84ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 49.23,
            "unit": "ms",
            "extra": "min 46.01ms, stddev 2.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1740.35,
            "unit": "ms",
            "extra": "min 1687.18ms, stddev 28.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 851.75,
            "unit": "ms",
            "extra": "min 836.86ms, stddev 51.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 607.8,
            "unit": "ms",
            "extra": "min 596.8ms, stddev 8.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 609.15,
            "unit": "ms",
            "extra": "min 599.07ms, stddev 5.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 669.76,
            "unit": "ms",
            "extra": "min 663.04ms, stddev 6.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 601.41,
            "unit": "ms",
            "extra": "min 595.82ms, stddev 3.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 31.3,
            "unit": "ms",
            "extra": "min 30.3ms, stddev 0.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.5,
            "unit": "ms",
            "extra": "min 1.21ms, stddev 0.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1979.65,
            "unit": "ms",
            "extra": "min 1966.74ms, stddev 9.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 459.93,
            "unit": "ms",
            "extra": "min 450.65ms, stddev 9.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "294fca051924770b9805bd7e909da7e670ca36f7",
          "message": "Merge pull request #13594 from yabirgb/smoller-findings\n\nSmoller findings",
          "timestamp": "2026-11-05T17:30:32Z",
          "url": "https://github.com/rotki/rotki/commit/294fca051924770b9805bd7e909da7e670ca36f7"
        },
        "date": 1793953508464,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1375.95,
            "unit": "ms",
            "extra": "min 1321.52ms, stddev 998.84ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 621.72,
            "unit": "ms",
            "extra": "min 597.89ms, stddev 264.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.46,
            "unit": "ms",
            "extra": "min 3.37ms, stddev 0.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 21.72,
            "unit": "ms",
            "extra": "min 21.26ms, stddev 0.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.3,
            "unit": "ms",
            "extra": "min 1.26ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.08,
            "unit": "ms",
            "extra": "min 1.02ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 55.99,
            "unit": "ms",
            "extra": "min 55.58ms, stddev 0.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 35.31,
            "unit": "ms",
            "extra": "min 35.09ms, stddev 0.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1481.35,
            "unit": "ms",
            "extra": "min 1376.01ms, stddev 60.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 744.81,
            "unit": "ms",
            "extra": "min 734.99ms, stddev 13.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 557.48,
            "unit": "ms",
            "extra": "min 549.89ms, stddev 7.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 553.81,
            "unit": "ms",
            "extra": "min 543.23ms, stddev 9.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 618.03,
            "unit": "ms",
            "extra": "min 603.98ms, stddev 7.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 550.25,
            "unit": "ms",
            "extra": "min 539.58ms, stddev 8.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 23.9,
            "unit": "ms",
            "extra": "min 22.06ms, stddev 2.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.41,
            "unit": "ms",
            "extra": "min 1.29ms, stddev 0.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.13,
            "unit": "ms",
            "extra": "min 1.09ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1820.01,
            "unit": "ms",
            "extra": "min 1777.87ms, stddev 31.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 399.05,
            "unit": "ms",
            "extra": "min 393.93ms, stddev 7.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "05cca8a8ea1c98b3794d469cee8225a966715259",
          "message": "refactor(frontend): share inline feedback pieces\n\nEvery inline question has one shape, ConfirmQuestion, with the tone\ncarried in the question: warning by default, error for anything that\ndestroys data. InlineConfirm and ConfirmPopover take it as one prop,\nand RowActions fills in the delete label and the error tone.\n\nTwo patterns that were copied by hand get a component each.\nConfirmMenu asks inside a menu: it keeps the menu open through the\nasking click, hides the entries without unmounting them, and gives\nfocus back to the entry that asked on cancel. The selection bar's\ncollapsed actions use it too. ConfirmInPlace turns a button into its\nquestion and back. ConfirmPopover no longer lets the menu move focus\noff Cancel, and every answer returns focus to the trigger.\n\nFailureStrip offers Retry only when a @retry handler is bound.\nuseFailureSlot holds a NamedFailure, named after the strip's title and\nfailure props, with report, clear and run; strips bind both props\nexplicitly. Anything else a holder needs, such as which data issue\nfailed, is kept beside the failure rather than inside it. The queried\naddress writes return a Result instead of a hand-made failure object.\n\nThe asset dialogs await the icon upload as part of the save. When the\nasset lands but its icon does not, the list refreshes and the dialog\nstays open naming the upload's failure; the next save retries only the\nicon, so a new asset is not added twice. The custom asset dialog now\nalso closes through its open state once a save lands, which it claimed\nto do but did not, so adding a second asset reopens it.\n\nThe confirm store is state-only again, and useConfirm().ask() returns\na promise of the choice for the history bulk deletes, the asset DB\nrestore and the snapshot leave guard. A second question settles the\nfirst as dismissed.\n\nFailures travel as plainfp Results instead of booleans, callbacks and\nside channels. useFailureSlot().run reports an Err an action returns.\nThe history event forms return their save failure to the dialog\ninstead of writing an injected ref. Ignoring, deleting history events,\nthe duplicate fixes and tag saves return Results carrying the raw\nerror, so a strip can say the backend is unreachable, and a delete the\nbackend refuses without a reason is named instead of left blank.\nuseDeleteQuestion fills in the Delete label and error tone in one\nplace, and the ETH validators table no longer throws while nothing is\nselected.",
          "timestamp": "2026-11-06T12:29:07Z",
          "url": "https://github.com/rotki/rotki/commit/05cca8a8ea1c98b3794d469cee8225a966715259"
        },
        "date": 1794037496584,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2151.75,
            "unit": "ms",
            "extra": "min 2148.44ms, stddev 1575.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 970.43,
            "unit": "ms",
            "extra": "min 949.34ms, stddev 373.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.5,
            "unit": "ms",
            "extra": "min 5.18ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 35.65,
            "unit": "ms",
            "extra": "min 34.1ms, stddev 1.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.82,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.45ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 90.65,
            "unit": "ms",
            "extra": "min 89.36ms, stddev 0.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 59.38,
            "unit": "ms",
            "extra": "min 58.11ms, stddev 1.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2096.34,
            "unit": "ms",
            "extra": "min 2046.85ms, stddev 43.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1145.1,
            "unit": "ms",
            "extra": "min 1136.78ms, stddev 16.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 839.56,
            "unit": "ms",
            "extra": "min 836.65ms, stddev 3.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 839.86,
            "unit": "ms",
            "extra": "min 837.45ms, stddev 2.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 924.99,
            "unit": "ms",
            "extra": "min 921.36ms, stddev 2.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 830.91,
            "unit": "ms",
            "extra": "min 824.66ms, stddev 3.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 33.7,
            "unit": "ms",
            "extra": "min 33.27ms, stddev 1.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.93,
            "unit": "ms",
            "extra": "min 1.77ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.56,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2789.94,
            "unit": "ms",
            "extra": "min 2780.06ms, stddev 6.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 614.81,
            "unit": "ms",
            "extra": "min 607.42ms, stddev 11.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "05cca8a8ea1c98b3794d469cee8225a966715259",
          "message": "refactor(frontend): share inline feedback pieces\n\nEvery inline question has one shape, ConfirmQuestion, with the tone\ncarried in the question: warning by default, error for anything that\ndestroys data. InlineConfirm and ConfirmPopover take it as one prop,\nand RowActions fills in the delete label and the error tone.\n\nTwo patterns that were copied by hand get a component each.\nConfirmMenu asks inside a menu: it keeps the menu open through the\nasking click, hides the entries without unmounting them, and gives\nfocus back to the entry that asked on cancel. The selection bar's\ncollapsed actions use it too. ConfirmInPlace turns a button into its\nquestion and back. ConfirmPopover no longer lets the menu move focus\noff Cancel, and every answer returns focus to the trigger.\n\nFailureStrip offers Retry only when a @retry handler is bound.\nuseFailureSlot holds a NamedFailure, named after the strip's title and\nfailure props, with report, clear and run; strips bind both props\nexplicitly. Anything else a holder needs, such as which data issue\nfailed, is kept beside the failure rather than inside it. The queried\naddress writes return a Result instead of a hand-made failure object.\n\nThe asset dialogs await the icon upload as part of the save. When the\nasset lands but its icon does not, the list refreshes and the dialog\nstays open naming the upload's failure; the next save retries only the\nicon, so a new asset is not added twice. The custom asset dialog now\nalso closes through its open state once a save lands, which it claimed\nto do but did not, so adding a second asset reopens it.\n\nThe confirm store is state-only again, and useConfirm().ask() returns\na promise of the choice for the history bulk deletes, the asset DB\nrestore and the snapshot leave guard. A second question settles the\nfirst as dismissed.\n\nFailures travel as plainfp Results instead of booleans, callbacks and\nside channels. useFailureSlot().run reports an Err an action returns.\nThe history event forms return their save failure to the dialog\ninstead of writing an injected ref. Ignoring, deleting history events,\nthe duplicate fixes and tag saves return Results carrying the raw\nerror, so a strip can say the backend is unreachable, and a delete the\nbackend refuses without a reason is named instead of left blank.\nuseDeleteQuestion fills in the Delete label and error tone in one\nplace, and the ETH validators table no longer throws while nothing is\nselected.",
          "timestamp": "2026-11-06T12:29:07Z",
          "url": "https://github.com/rotki/rotki/commit/05cca8a8ea1c98b3794d469cee8225a966715259"
        },
        "date": 1794124401159,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2673.07,
            "unit": "ms",
            "extra": "min 2669.15ms, stddev 1998.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1225.78,
            "unit": "ms",
            "extra": "min 1203.95ms, stddev 430.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.88,
            "unit": "ms",
            "extra": "min 6.67ms, stddev 0.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 43.22,
            "unit": "ms",
            "extra": "min 41.17ms, stddev 1.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.51,
            "unit": "ms",
            "extra": "min 2.35ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 129.24,
            "unit": "ms",
            "extra": "min 126.83ms, stddev 2.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 84.28,
            "unit": "ms",
            "extra": "min 83.36ms, stddev 0.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2618.67,
            "unit": "ms",
            "extra": "min 2615.17ms, stddev 23.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1464.54,
            "unit": "ms",
            "extra": "min 1458.06ms, stddev 14.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1006.91,
            "unit": "ms",
            "extra": "min 1000.35ms, stddev 6.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1006.36,
            "unit": "ms",
            "extra": "min 1002.58ms, stddev 5.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1114.3,
            "unit": "ms",
            "extra": "min 1105.39ms, stddev 6.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 997.14,
            "unit": "ms",
            "extra": "min 985.37ms, stddev 6.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 40.78ms, stddev 1.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.57,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 3384.53,
            "unit": "ms",
            "extra": "min 3360.6ms, stddev 58.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 780.49,
            "unit": "ms",
            "extra": "min 766.71ms, stddev 14.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "weiihann",
            "username": "weiihann",
            "email": "47109095+weiihann@users.noreply.github.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "143305e1fd9443964d7ae64f9091598507f6819d",
          "message": "Rename Binance Smart Chain to BNB Smart Chain\n\nBinance rebranded the chain as BNB Smart Chain. Update the\nuser-facing name in the chain label, the location catalog, the\nlocale strings, the API docs, and the tests that assert it.\n\nIdentifiers (binance_sc, BINANCE_SC) are unchanged, as is the\nCoinLedger importer, which matches the text CoinLedger exports.",
          "timestamp": "2026-11-06T15:24:38Z",
          "url": "https://github.com/rotki/rotki/commit/143305e1fd9443964d7ae64f9091598507f6819d"
        },
        "date": 1794213356946,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2670.14,
            "unit": "ms",
            "extra": "min 2615.53ms, stddev 1857.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1202.58,
            "unit": "ms",
            "extra": "min 1197.89ms, stddev 430.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.64,
            "unit": "ms",
            "extra": "min 6.53ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.2,
            "unit": "ms",
            "extra": "min 39.58ms, stddev 1.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.5,
            "unit": "ms",
            "extra": "min 2.26ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.73,
            "unit": "ms",
            "extra": "min 122.61ms, stddev 1.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 83.2,
            "unit": "ms",
            "extra": "min 82.13ms, stddev 0.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2680.56,
            "unit": "ms",
            "extra": "min 2669.92ms, stddev 28.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1463.73,
            "unit": "ms",
            "extra": "min 1450.06ms, stddev 20.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 996.37,
            "unit": "ms",
            "extra": "min 989.73ms, stddev 4.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 998.21,
            "unit": "ms",
            "extra": "min 990.94ms, stddev 3.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1104.69,
            "unit": "ms",
            "extra": "min 1103.68ms, stddev 2.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 983.56,
            "unit": "ms",
            "extra": "min 982.83ms, stddev 1.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.41,
            "unit": "ms",
            "extra": "min 39.62ms, stddev 1.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.35,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 3372.05,
            "unit": "ms",
            "extra": "min 3365.58ms, stddev 5.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 770.42,
            "unit": "ms",
            "extra": "min 762.66ms, stddev 4.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "4aca39ed702adbf2309c5e026409183d251bdf0c",
          "message": "test(bitvavo): pin POL/SKY/TRAC mappings\n\nPOL, SKY and TRAC exist in the global DB as identifiers of unrelated\nlegacy assets, so without a Bitvavo mapping the ticker fallback\nresolves them silently to the wrong project. Apply the payload of\nrotki/data location_asset_mappings v19 (rotki/data#297) through the\ndata updater and check that asset_from_bitvavo resolves them to\nPolygon Ecosystem Token, Sky and OriginTrail.",
          "timestamp": "2026-11-09T19:51:58Z",
          "url": "https://github.com/rotki/rotki/commit/4aca39ed702adbf2309c5e026409183d251bdf0c"
        },
        "date": 1794300605861,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2462.8,
            "unit": "ms",
            "extra": "min 2413.46ms, stddev 1811.94ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1159.04,
            "unit": "ms",
            "extra": "min 1150.56ms, stddev 396.6ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.95,
            "unit": "ms",
            "extra": "min 6.65ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.23,
            "unit": "ms",
            "extra": "min 39.74ms, stddev 0.34ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.41,
            "unit": "ms",
            "extra": "min 2.28ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.93,
            "unit": "ms",
            "extra": "min 1.8ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 115.82,
            "unit": "ms",
            "extra": "min 112.71ms, stddev 2.31ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 72.36,
            "unit": "ms",
            "extra": "min 71.07ms, stddev 1.07ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2464.63,
            "unit": "ms",
            "extra": "min 2462.85ms, stddev 4.06ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1395.44,
            "unit": "ms",
            "extra": "min 1391.26ms, stddev 9.28ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1007.27,
            "unit": "ms",
            "extra": "min 1001.92ms, stddev 3.17ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1006,
            "unit": "ms",
            "extra": "min 1005.2ms, stddev 2.47ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1110.39,
            "unit": "ms",
            "extra": "min 1105.6ms, stddev 4.8ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 999.01,
            "unit": "ms",
            "extra": "min 995.6ms, stddev 2.52ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.78,
            "unit": "ms",
            "extra": "min 40.27ms, stddev 0.41ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 3369.93,
            "unit": "ms",
            "extra": "min 3361.03ms, stddev 7.13ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 701.15,
            "unit": "ms",
            "extra": "min 698.61ms, stddev 2.62ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Asish Kumar",
            "username": "officialasishkumar",
            "email": "officialasishkumar@gmail.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "24804f9eb5a755d08c109f170c7915d5cfd4053c",
          "message": "Give the liveness endpoints a worker lane\n\nEvery REST request goes through one a2wsgi bridge whose executor has\nWSGI_BRIDGE_WORKERS threads, and requests beyond that queue FIFO. With\nthe pool held by slow synchronous requests (history events queries,\nsnapshot import/export, sync mode scripts), /ping, /tasks/<id> and\n/messages waited behind them. Health checks then failed, finished async\ntasks could not be collected and the frontend's retries piled more\nrequests into the same queue.\n\nRoute /ping, /messages, /tasks and /tasks/<id> through a second bridge\nover the same Flask app, with an executor of LIVENESS_LANE_WORKERS (4)\nthreads. Those handlers are quick in-memory reads, so the small pool\nanswers them even with the main one saturated. /tasks/trigger and\n/tasks/scheduler are not polled and stay on the main pool, as does\n/users: logout is one of the slow endpoints and would tie up the lane.\n\nThe tests check that only those four routes match the lane, against the\nreal URL map, and that with every main pool worker blocked and another\nrequest queued the liveness endpoints still answer.\n\nCloses #12578",
          "timestamp": "2026-11-10T14:34:53Z",
          "url": "https://github.com/rotki/rotki/commit/24804f9eb5a755d08c109f170c7915d5cfd4053c"
        },
        "date": 1794384839266,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2573.53,
            "unit": "ms",
            "extra": "min 2517.81ms, stddev 1937.49ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1190.89,
            "unit": "ms",
            "extra": "min 1170.97ms, stddev 426.82ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.16,
            "unit": "ms",
            "extra": "min 7.14ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.53,
            "unit": "ms",
            "extra": "min 40.38ms, stddev 0.78ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.71,
            "unit": "ms",
            "extra": "min 2.44ms, stddev 0.28ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 122.31,
            "unit": "ms",
            "extra": "min 121.69ms, stddev 3.39ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 75.27,
            "unit": "ms",
            "extra": "min 72.97ms, stddev 2.42ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2522.41,
            "unit": "ms",
            "extra": "min 2516.76ms, stddev 28.9ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1426.2,
            "unit": "ms",
            "extra": "min 1406.43ms, stddev 17.02ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1007.24,
            "unit": "ms",
            "extra": "min 1005.06ms, stddev 3.99ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1009.1,
            "unit": "ms",
            "extra": "min 1007.25ms, stddev 4.34ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1115.4,
            "unit": "ms",
            "extra": "min 1112.92ms, stddev 2.6ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1001.36,
            "unit": "ms",
            "extra": "min 999.46ms, stddev 4.02ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 42.22,
            "unit": "ms",
            "extra": "min 41.2ms, stddev 0.8ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 3.02,
            "unit": "ms",
            "extra": "min 2.48ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.2,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 3397.76,
            "unit": "ms",
            "extra": "min 3378.63ms, stddev 10.37ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 718.1,
            "unit": "ms",
            "extra": "min 713.16ms, stddev 2.46ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "6ebf8f1eec447a9e6c2633edcae73b68eff03389",
          "message": "feat(frontend): finish the failure wording\n\nA dock row whose failure only a new key can fix now links to the page\nthat edits that key, beside where Retry would be.\n\nAn exchange table left empty by a failed refresh says the refresh\nfailed instead of claiming the exchange holds nothing.\n\nA failed bank removal is named above the table, as exchange removal\nalready is, instead of in a toast.\n\nThe notification overflow banner and the repull dialog's error path\nare removed: the 200-row cap stays, and a repull reports failures as\ntask results, so the dialog's catch could never run.",
          "timestamp": "2026-11-10T11:52:17Z",
          "url": "https://github.com/rotki/rotki/commit/6ebf8f1eec447a9e6c2633edcae73b68eff03389"
        },
        "date": 1794473274997,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1584.74,
            "unit": "ms",
            "extra": "min 1583.53ms, stddev 1337.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 637.38,
            "unit": "ms",
            "extra": "min 624.65ms, stddev 336.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.8,
            "unit": "ms",
            "extra": "min 3.72ms, stddev 0.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 24.31,
            "unit": "ms",
            "extra": "min 22.67ms, stddev 1.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.52,
            "unit": "ms",
            "extra": "min 1.35ms, stddev 0.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.17,
            "unit": "ms",
            "extra": "min 1.02ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 65.44,
            "unit": "ms",
            "extra": "min 61.25ms, stddev 2.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 39.47,
            "unit": "ms",
            "extra": "min 38.36ms, stddev 1.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1635.44,
            "unit": "ms",
            "extra": "min 1583.9ms, stddev 64.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 758.11,
            "unit": "ms",
            "extra": "min 735.07ms, stddev 29.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 588.57,
            "unit": "ms",
            "extra": "min 558.64ms, stddev 15.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 579.95,
            "unit": "ms",
            "extra": "min 554.25ms, stddev 14.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 648.77,
            "unit": "ms",
            "extra": "min 621.85ms, stddev 12.84ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 574.81,
            "unit": "ms",
            "extra": "min 550.21ms, stddev 13.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 25.54,
            "unit": "ms",
            "extra": "min 24.16ms, stddev 1.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.63,
            "unit": "ms",
            "extra": "min 1.51ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.22,
            "unit": "ms",
            "extra": "min 1.02ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1935.04,
            "unit": "ms",
            "extra": "min 1839.74ms, stddev 48.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 420.75,
            "unit": "ms",
            "extra": "min 408.77ms, stddev 11.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "4a2ba33a3ea6d8adaacf53d692c1f157499d6e5e",
          "message": "Add more info about what to check for VCR",
          "timestamp": "2026-11-13T07:36:59Z",
          "url": "https://github.com/rotki/rotki/commit/4a2ba33a3ea6d8adaacf53d692c1f157499d6e5e"
        },
        "date": 1794559190645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2149.09,
            "unit": "ms",
            "extra": "min 2148.59ms, stddev 1620.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 970.42,
            "unit": "ms",
            "extra": "min 935.62ms, stddev 368.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.3,
            "unit": "ms",
            "extra": "min 5.0ms, stddev 0.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 34.35,
            "unit": "ms",
            "extra": "min 31.88ms, stddev 2.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.75,
            "unit": "ms",
            "extra": "min 1.63ms, stddev 0.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.51,
            "unit": "ms",
            "extra": "min 1.39ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 93.93,
            "unit": "ms",
            "extra": "min 92.49ms, stddev 25.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.42,
            "unit": "ms",
            "extra": "min 57.34ms, stddev 85.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2099.81,
            "unit": "ms",
            "extra": "min 2095.88ms, stddev 46.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1172.98,
            "unit": "ms",
            "extra": "min 1161.28ms, stddev 8.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 842.26,
            "unit": "ms",
            "extra": "min 840.45ms, stddev 3.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 844.83,
            "unit": "ms",
            "extra": "min 841.36ms, stddev 2.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 929.99,
            "unit": "ms",
            "extra": "min 925.33ms, stddev 2.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 832.71,
            "unit": "ms",
            "extra": "min 832.38ms, stddev 0.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 36.76,
            "unit": "ms",
            "extra": "min 32.86ms, stddev 1.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.55ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2814.63,
            "unit": "ms",
            "extra": "min 2806.85ms, stddev 5.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 617.82,
            "unit": "ms",
            "extra": "min 596.76ms, stddev 38.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Asish Kumar",
            "username": "officialasishkumar",
            "email": "officialasishkumar@gmail.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "6fa41dcd14fd4dfb40fee70ae0c4dfd6600a8909",
          "message": "Support Ethena staking on Ethereum\n\nStaking USDe for sUSDe or ENA for sENA, starting the cooldown to unstake\nand the final unstake all showed up as plain transfers, and USDe or ENA\nwaiting in a cooldown was missing from the balances, since the staked\ntokens are burned when the cooldown starts and the underlying tokens sit\nin the vault's silo until unstake.\n\nBoth vaults are ERC4626 tokens with a cooldown, so one decoder handles\nthem. The Deposit event turns the stake into a deposit for wrapped and a\nreceive wrapped. A Withdraw event to the vault's silo turns the burned\nstaked tokens into a return wrapped that starts the cooldown. The sUSDe\nunstake emits no event, so a post-decoding rule turns the silo's transfer\nto the receiver into a redeem wrapped for both vaults. The vaults and the\nsilos map to the ethena counterparty, which also catches unstakes made\nthrough a Safe.\n\nEthenaBalances queries cooldowns(address) of the vaults that each\naddress returned staked tokens to, and reports the amount awaiting the\nunstake together with the time it can be claimed.\n\nFix #11048",
          "timestamp": "2026-11-12T08:04:40Z",
          "url": "https://github.com/rotki/rotki/commit/6fa41dcd14fd4dfb40fee70ae0c4dfd6600a8909"
        },
        "date": 1794643131108,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1894.16,
            "unit": "ms",
            "extra": "min 1842.68ms, stddev 1587.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 729.48,
            "unit": "ms",
            "extra": "min 715.74ms, stddev 301.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.98,
            "unit": "ms",
            "extra": "min 4.09ms, stddev 0.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 29.77,
            "unit": "ms",
            "extra": "min 28.55ms, stddev 1.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.87,
            "unit": "ms",
            "extra": "min 1.45ms, stddev 0.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.28,
            "unit": "ms",
            "extra": "min 1.12ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 79.83,
            "unit": "ms",
            "extra": "min 76.8ms, stddev 1.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 47.38,
            "unit": "ms",
            "extra": "min 44.49ms, stddev 1.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1842.97,
            "unit": "ms",
            "extra": "min 1740.85ms, stddev 56.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 813.72,
            "unit": "ms",
            "extra": "min 743.96ms, stddev 44.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 603.81,
            "unit": "ms",
            "extra": "min 596.81ms, stddev 8.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 608.41,
            "unit": "ms",
            "extra": "min 600.49ms, stddev 5.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 35.27,
            "unit": "ms",
            "extra": "min 33.75ms, stddev 1.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 592.61,
            "unit": "ms",
            "extra": "min 581.82ms, stddev 6.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 31.45,
            "unit": "ms",
            "extra": "min 27.65ms, stddev 1.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.77,
            "unit": "ms",
            "extra": "min 1.64ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.28,
            "unit": "ms",
            "extra": "min 1.22ms, stddev 0.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 518.89,
            "unit": "ms",
            "extra": "min 499.4ms, stddev 10.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 461.37,
            "unit": "ms",
            "extra": "min 448.43ms, stddev 9.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "0107398f506fb49631504fffc14e23a24e22f877",
          "message": "fix: classify detected NFTs consistently\n\nTreat ERC721 and Solana NFT identifiers as non-fungible across net value, holdings, snapshots, sending, and NFT-only search. Match historical balances through the assets table to avoid scanning all EVM balance history.\n\nFix #13296",
          "timestamp": "2026-11-14T20:49:21Z",
          "url": "https://github.com/rotki/rotki/commit/0107398f506fb49631504fffc14e23a24e22f877"
        },
        "date": 1794730802420,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1691.52,
            "unit": "ms",
            "extra": "min 1584.72ms, stddev 1441.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 670.06,
            "unit": "ms",
            "extra": "min 646.34ms, stddev 316.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.4,
            "unit": "ms",
            "extra": "min 3.61ms, stddev 0.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 25.65,
            "unit": "ms",
            "extra": "min 25.08ms, stddev 2.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.26ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.23,
            "unit": "ms",
            "extra": "min 1.03ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 69.49,
            "unit": "ms",
            "extra": "min 66.94ms, stddev 6.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 41.86,
            "unit": "ms",
            "extra": "min 41.51ms, stddev 1.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1636.03,
            "unit": "ms",
            "extra": "min 1584.25ms, stddev 84.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 690.41,
            "unit": "ms",
            "extra": "min 666.32ms, stddev 315.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 572.38,
            "unit": "ms",
            "extra": "min 570.51ms, stddev 7.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 567.43,
            "unit": "ms",
            "extra": "min 564.1ms, stddev 10.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 22.47,
            "unit": "ms",
            "extra": "min 21.47ms, stddev 4.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 563.24,
            "unit": "ms",
            "extra": "min 552.81ms, stddev 16.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 25.73,
            "unit": "ms",
            "extra": "min 25.62ms, stddev 0.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.58,
            "unit": "ms",
            "extra": "min 1.32ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.21,
            "unit": "ms",
            "extra": "min 1.1ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 481.86,
            "unit": "ms",
            "extra": "min 469.1ms, stddev 9.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 420.3,
            "unit": "ms",
            "extra": "min 420.15ms, stddev 1.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "4934bd00a2a25d2668df93ded37e9cec6e6e0a40",
          "message": "feat: measure MCP demand and upgrade attribution\n\nThere was no way to tell how much the MCP server is used, which tools\npeople rely on, or how often free and Supporter users hit the premium\nwall. Without that, we cannot judge MCP demand or whether it leads to\nupgrades.\n\nMCP events now go through the existing opt-in usage analytics and are\nonly sent when submit_usage_analytics is enabled. No tool arguments,\nqueries, addresses or other user content is collected:\n- mcp_usage, once per session and model, now includes the user's plan\n- mcp_tool_used, once per distinct tool per session, with the tool name\n- mcp_gated, once per session when a tool returns premium_required.\n  premium_check_failed (backend errors) is excluded so outages are not\n  counted as demand.\n\nThe premium check now caches the user's actual tier instead of a yes/no\nMCP-access flag, so analytics can read the plan without an extra\ncapabilities request. The cache is behind a lock because analytics and\nthe premium check read it from different threads.\n\nUpgrade links now carry UTM parameters, with a separate campaign for\neach entry point: MCP premium errors (premium_required), the MCP\nsettings gate (mcp_settings) and the premium settings page\n(premium_settings). The premium settings page is the general upgrade\npage, so it uses the desktop medium rather than mcp, so that its\nupgrades are not counted as MCP-driven. The MCP settings gate keeps its\nupgrade button visible for subscribers whose tier does not include MCP,\nso they can upgrade from there",
          "timestamp": "2026-11-15T14:20:14Z",
          "url": "https://github.com/rotki/rotki/commit/4934bd00a2a25d2668df93ded37e9cec6e6e0a40"
        },
        "date": 1794817711666,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2302.79,
            "unit": "ms",
            "extra": "min 2196.1ms, stddev 1697.06ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1074.23,
            "unit": "ms",
            "extra": "min 1061.21ms, stddev 391.68ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.03,
            "unit": "ms",
            "extra": "min 5.97ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 36.67,
            "unit": "ms",
            "extra": "min 36.25ms, stddev 0.54ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.18ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 103.8,
            "unit": "ms",
            "extra": "min 102.84ms, stddev 38.54ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 65.78,
            "unit": "ms",
            "extra": "min 64.22ms, stddev 26.79ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2209.64,
            "unit": "ms",
            "extra": "min 2197.22ms, stddev 28.74ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1128.73,
            "unit": "ms",
            "extra": "min 1120.88ms, stddev 8.0ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 965.83,
            "unit": "ms",
            "extra": "min 955.45ms, stddev 5.23ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 964.99,
            "unit": "ms",
            "extra": "min 952.58ms, stddev 5.73ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 27.97,
            "unit": "ms",
            "extra": "min 26.77ms, stddev 0.94ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 942.65,
            "unit": "ms",
            "extra": "min 931.57ms, stddev 4.97ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 36.45,
            "unit": "ms",
            "extra": "min 36.33ms, stddev 0.4ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.26,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.8ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 780.25,
            "unit": "ms",
            "extra": "min 774.16ms, stddev 4.19ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 689.93,
            "unit": "ms",
            "extra": "min 680.07ms, stddev 5.78ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e1bed6f63dcc515ac6e6f99d7460c3763ece1a23",
          "message": "Merge pull request #13178 from yabirgb/remediation-tasks\n\nRemediation tasks",
          "timestamp": "2026-11-16T13:05:42Z",
          "url": "https://github.com/rotki/rotki/commit/e1bed6f63dcc515ac6e6f99d7460c3763ece1a23"
        },
        "date": 1794908538648,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2552.38,
            "unit": "ms",
            "extra": "min 2501.01ms, stddev 1847.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1179.35,
            "unit": "ms",
            "extra": "min 1169.83ms, stddev 421.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.39,
            "unit": "ms",
            "extra": "min 6.34ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 38.77,
            "unit": "ms",
            "extra": "min 38.5ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 2.14ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.9,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.58,
            "unit": "ms",
            "extra": "min 121.39ms, stddev 0.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 79.34,
            "unit": "ms",
            "extra": "min 79.03ms, stddev 0.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2503.05,
            "unit": "ms",
            "extra": "min 2501.92ms, stddev 25.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1256.43,
            "unit": "ms",
            "extra": "min 1242.35ms, stddev 10.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 972.84,
            "unit": "ms",
            "extra": "min 971.12ms, stddev 1.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 971.24,
            "unit": "ms",
            "extra": "min 969.38ms, stddev 2.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 25.52,
            "unit": "ms",
            "extra": "min 25.26ms, stddev 0.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 949.83,
            "unit": "ms",
            "extra": "min 947.96ms, stddev 1.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 38.87,
            "unit": "ms",
            "extra": "min 38.78ms, stddev 0.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.24,
            "unit": "ms",
            "extra": "min 2.18ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 848.15,
            "unit": "ms",
            "extra": "min 843.17ms, stddev 4.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 757.33,
            "unit": "ms",
            "extra": "min 756.39ms, stddev 2.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0e2caf6decb4192a7da392da0b00e9794b23bf92",
          "message": "Accounting diagnosis and approved repairs via MCP (#13677)\n\n* feat(accounting): diagnose balance buckets\n\nDiagnosing an accounting problem meant reconstructing the historical\nbalance engine's state by hand: nothing explained why a bucket stopped,\nwhat each event did to it, or why a bridge leg stayed unmatched.\n\nAdd read-only diagnostics that reuse the engine's own rules instead of\nreimplementing them:\n- Bucket.effects_with_rule reports which branch decided an event's\n  bucket effects, so every effect is traceable to a named rule.\n- get_accounting_health tells healthy apart from unprocessed, stale,\n  blocked, mismatched and unverified, with reason counts per status.\n  The reconciliation report now keeps every classified bucket for it.\n- trace_bucket replays a bucket's events with exact decimal running\n  balances, the stop and the balances the last pass stored, so stale\n  metrics and one-wei residues are visible.\n- explain_data_issue separates facts, hypotheses and conflicts between\n  an issue and its bucket, e.g. a dismissed issue whose bucket is still\n  stopped.\n- inspect_transaction compares a transaction's decoded effects with the\n  transfers in its saved receipt.\n- explain_bridge_match runs the matcher's candidate classification,\n  which now returns a rejection reason, over every candidate.\n\nNothing here writes or queries a remote.\n\nRefs #13672\n\n* feat(accounting): add approved remediation plans\n\nThe diagnostics can show what is wrong, but there was no bounded way to\nrepair it: redecoding or relinking events was all or nothing, with no\nrecord of what was proposed, approved and changed, and nothing checked\nafterwards whether the repair cleared the stop it targeted.\n\nA remediation plan is a previewed repair of one of two kinds:\nredecoding EVM transactions with the current decoders (customized ones\nonly when explicitly requested) or linking a bridge leg with a\ncounterpart the matcher considers eligible. The preview stores the\nexact event and bucket effect diffs, the baseline stops and issues of\nthe affected buckets and digests of the events it was computed from.\n\nApplying needs a stated approval, a pending and unexpired plan and\nunchanged events, so a stale or repeated apply changes nothing. It\nrecords an outcome per item, reprocesses the affected range and\nverifies the result from the bucket processing stops rather than from\nissue states. Every transition is kept in an audit table. Both new\ntables go into the unreleased v53->v54 upgrade.\n\nRefs #13672\n\n* feat(api): expose accounting diagnosis endpoints\n\nThe diagnostics and remediation plans were only reachable from Python,\nso neither the MCP server nor any other client could use them.\n\nAdd endpoints under /data_issues/diagnostics for health, issue\nlisting, issue explanation, bucket traces, transactions and bridge\nmatches, and under /data_issues/remediation_plans to create, read,\napply, reject and verify plans. Creating and applying plans can run as\nasync tasks since they decode and reprocess. Plan conflicts return 409\nwith a machine readable code in the result. All endpoints are behind\nthe accounting update feature flag and documented in docs/api.rst.\n\nRefs #13672\n\n* feat(mcp): add accounting diagnosis and repair tools\n\nAn agent investigating accounting problems through the MCP server could\nonly run SQL over privacy-filtered events, so it had to reconstruct the\nbalance engine's state itself, doing balance arithmetic in binary\nfloats, and had no safe way to repair what it found.\n\nAdd nine tools over the new endpoints: get_accounting_health,\nlist_data_issues, explain_data_issue, trace_bucket,\ninspect_transaction, explain_bridge_match, preview_remediation,\napply_remediation and verify_remediation.\n\nIdentifiers stay private outside raw mode. Addresses, transaction\nhashes and group identifiers become the same anon_ hashes the analytics\ntables use, so diagnoses join with SQL results, and the server resolves\nthem when the agent hands one back. The analytics layer now remembers\nwhat it hashed for this. Buckets get bucket_ references. All references\nare dropped when the privacy mode changes, and embedded identifiers in\nfree text are scrubbed.\n\napply_remediation asks the user to approve the plan through an MCP\nelicitation in their client. A declined plan is rejected for good, and\na client without elicitation support cannot apply plans at all.\n\nRefs #13672\n\n* feat(mcp): track, cancel and scope accounting work\n\nThree gaps of the accounting diagnosis tools:\n\n- A preview or apply that outlasted the tool's wait only returned a\n  task id, with no way to get its result or stop it. Add\n  get_remediation_task and cancel_remediation_task. They only accept\n  tasks these tools started, so an agent can't touch tasks the user\n  started in rotki. A cancelled apply stops between transactions,\n  keeps what was already redecoded, and marks the plan\n  partially_applied or cancelled instead of leaving it applying.\n- Health did not say whether the archive queries that rebasing\n  reconciliation and divergence search need are possible. It now\n  counts the active RPC nodes of each chain by their saved archive\n  probe.\n- References were only dropped when the privacy mode changed, so after\n  another user logged in a reference could resolve against that\n  user's data. The MCP session state, including loaded analytics\n  tables, is now also dropped when the logged-in user changes.\n\nRefs #13672\n\n* feat(mcp): flag deceptive assets and link to rotki\n\nThe accounting tools never return asset names, symbols or notes, since\na scam token controls them, but that also hid the evidence that an\nasset is a lookalike or phishing token. And in raw privacy mode, where\nidentifiers may be shown, the agent still could not point the user to\nthe transaction in rotki.\n\nDiagnoses now carry asset_signals: per involved asset, structural flags\nread from its metadata (spam_flagged, mixed_scripts as in a Cyrillic\nletter inside a Latin symbol, invisible_characters, link_in_metadata,\nunknown_asset), never the text itself. An unfamiliar or unpriced asset\nis not flagged, so a flag is evidence rather than a spam verdict.\n\nIn raw mode every result naming a transaction gets a ui_route opening\nits events in rotki. Other modes keep pointing at the Data issues page,\nbecause such a route would expose the transaction identifier.\n\nRefs #13672\n\n* fix(db): expect remediation tables in upgrade\n\ntest_latest_upgrade_correctness compares the tables the latest upgrade\ncreates with an expected set. The v53->v54 upgrade now also creates\nremediation_plans and remediation_plan_audit, which were missing from that\nset, so the test failed.\n\n* fix(accounting): count protocol fees in receipt check\n\ninspect_transaction compares the decoded wallet effects of a transaction\nwith the transfers in its saved receipt. It left every SPEND/FEE event out\nof the decoded side to skip gas, but protocol fees use that type too and do\nshow up as token transfers: a Hop deposit with a bonder fee, for example,\nwas always reported as a discrepancy of the fee amount, pointing the agent\nat a decoding bug that doesn't exist. Only gas events are left out now.\n\n* fix(accounting): scope bridge link previews\n\nA bridge link plan is only meant to propose a candidate the matcher would\nconsider, but the preview relied on classify_bridge_candidate alone. The\nmatcher also requires the anchor to be a bridge leg, and its candidate\nquery restricts the time window and the assets. So a plain spend could be\nused as the anchor, and a receive far outside the window or of another\ntoken with a matching amount could be linked, rewriting it into a bridge\nleg, while explain_bridge_match reported the same candidate as rejected.\n\nThe preview now applies the same checks as explain_bridge_match: a\nnon-bridge anchor is refused with not_a_bridge_leg, and a candidate\noutside the window or the searched assets is rejected, unless it shares\nthe leg's exact transfer id, which the matcher accepts regardless. Both\nuse one shared description of the matcher's search so they can't diverge.\n\n* fix(accounting): judge remediation by applied items\n\nApplying and verifying a plan took the earliest timestamp over every plan\nitem, including ones that were never applied (no_change, blocked,\npreview_failed, unsupported). When another processing pass ran during the\napply and finished with the redecoded range still stale, that earlier\ntimestamp made verification believe the change had been re-evaluated, and\nit judged the plan from stops computed on the old events, typically\nreporting not_repaired. Reprocessing and verification now start from the\napplied items only, which carry their timestamp in their outcome.\n\nA clean apply was also reported as partially_applied whenever the plan had\nan item that was never applicable, since those are recorded as skipped.\nThe plan is applied when every applicable item was.\n\nThe stale-from timestamp is cached as text, so get_processing_state\nreturned a string and verification failed comparing it with an integer\nwhenever a pass had run and something was still stale. It is returned as\nan integer now.\n\n* fix(accounting): audit only verdict changes\n\nverify_plan wrote an audit entry on every call. Agents are told to call\nverify_remediation again until a processing pass has re-evaluated the\nplan, so polling filled the plan's audit trail with identical entries. A\nverification is now recorded only when its verdict differs from the last\nrecorded one.\n\n* fix(accounting): take health stops from the report\n\nget_accounting_health derived the blocked status and its list of stops\nfrom the raw bucket stops, while the reconciliation report shown in the\nsame response leaves out stops of ignored assets and of wallet buckets of\naccounts that are no longer tracked. Ignoring an asset deletes neither its\nstops nor marks balances stale, so once a stopped spam bucket's asset was\nignored, health stayed blocked indefinitely and listed that stop while its\nown coverage counted no blocked bucket. Health now reads the stops of the\nbuckets in the report's scope.\n\n* fix(accounting): mirror processor rebasing in trace\n\nThe bucket trace treated any negative balance of a rebasing-asset bucket\nas awaiting reconciliation and kept applying later events. The processor\nonly waits for a reconciliation on on-chain rebasing events: a rebasing\nasset that goes negative through an exchange or manual event stops the\nbucket. For such a bucket the trace showed no stop row although the bucket\nhad one, later rows showed balances the engine never computed, and the\nissue explanation reported no events left unapplied. The trace now applies\nthe same rule as the processor.\n\n* fix(accounting): count pending decoding per chain\n\nexplain_data_issue reports a pending_decoding prerequisite when the\naccount of the issue's bucket has undecoded transactions. The count\nmatched only the address, so an address tracked on several EVM chains had\nits undecoded transactions on every chain counted for an issue of one of\nthem, and an agent was told to wait for decoding that can't affect that\nbucket. Only transactions of the bucket's chain are counted now.\n\n* feat(mcp): name event rewrites in approval prompt\n\nThe approval prompt for apply_remediation listed only the per-bucket net\neffects of a plan. Linking a bridge leg usually changes no net balance, so\nthe user approved without seeing that a plain receive or spend gets\nrewritten into a bridge leg, or that a zksync exit takes a new amount. The\nprompt now names each event a bridge link rewrites and how, and for a\nredecode how many events change, get added and get removed.\n\nTo pair each current event with its proposed version, a bridge link plan\nlists the proposed events in the order of the current ones, which differed\nwhen the anchor was the withdrawal leg.\n\n* fix(accounting): move plans into remediation pkg\n\nThe rebase onto develop brought in the data_issues/remediation/\npackage of the automatic remediation pipeline. A package takes\nprecedence over a module of the same name, so it hid\ndata_issues/remediation.py and importing the API schemas failed\nwith \"cannot import name 'APPROVAL_METHODS'\": the backend could\nnot start.\n\nThe remediation plans now live in data_issues/remediation/plans.py\nand every import and test patch points there. Tests that develop\nadded for the pipeline also patched the old private\n_preview_transaction, which this branch made public as\npreview_transaction, so they patch the public name now.\n\n* fix(accounting): judge redecoded stops correctly\n\nRedecoding a transaction deletes its events and saves new ones, so\nthey get new identifiers. Verification compared the stop of each\nbucket by event identifier, so a stop that was still in the\nredecoded transaction looked like it had moved, and the negative\nbalance issue raised again on the replacing event counted as a new\none. A redecode that repaired nothing was reported as\nnew_problems_revealed instead of not_repaired. A stop still inside\na redecoded transaction now counts as persisted, and its re-raised\nissue is not new.\n\nA redecode that changes events without changing any bucket's net\neffect had no affected buckets, so verification found nothing to\njudge and reported the plan as repaired while the stop was still\nthere. Buckets stopped at an event of a previewed transaction are\nnow always affected.\n\nA bridge link the database refuses raised out of apply and left\nthe plan in the applying state for good, where it could neither be\napplied again nor verified. The refusal is now the item's failed\noutcome and the plan fails.\n\n* feat(mcp): link issues and split observed holdings\n\nTwo parts of #13672 the first version left as follow-ups.\n\nObserved-only holdings: a holding that the account has no history\nof at all, usually an unsolicited airdrop, was a mismatch like any\ndisagreement over a bucket with history, so health stayed\n\"mismatch\" because of airdrops. Health now reports a\nmismatch_breakdown (with history, observed only, and observed only\nwith deceptive asset metadata), and only a mismatch with history\nmakes the status \"mismatch\". When only observed-only ones remain\nthe status is \"observed_only_mismatch\". The issue list marks each\nbalance mismatch as observed_only or not and returns the\nasset_signals of the listed assets. Observed-only holdings are not\ndeclared spam: one received in a transaction rotki missed looks the\nsame.\n\nLinks outside raw mode: transaction routes name the transaction, so\nthey stay raw-mode only. A data issue id is a row number, and the\ndata issues page already opens one from ?issue=<id>, so every issue\nnow carries an issue_ui_route in every privacy mode.\n\nFix #13672",
          "timestamp": "2026-11-17T14:52:12Z",
          "url": "https://github.com/rotki/rotki/commit/0e2caf6decb4192a7da392da0b00e9794b23bf92"
        },
        "date": 1794992466262,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2042.08,
            "unit": "ms",
            "extra": "min 2041.45ms, stddev 1540.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 919.21,
            "unit": "ms",
            "extra": "min 912.85ms, stddev 362.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.75,
            "unit": "ms",
            "extra": "min 4.65ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 31.46,
            "unit": "ms",
            "extra": "min 30.76ms, stddev 0.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.72,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.53,
            "unit": "ms",
            "extra": "min 1.4ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.68,
            "unit": "ms",
            "extra": "min 85.6ms, stddev 0.84ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 55.45,
            "unit": "ms",
            "extra": "min 54.71ms, stddev 1.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2044.17,
            "unit": "ms",
            "extra": "min 2041.16ms, stddev 21.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 974.15,
            "unit": "ms",
            "extra": "min 968.03ms, stddev 6.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 831.71,
            "unit": "ms",
            "extra": "min 826.96ms, stddev 3.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 829.78,
            "unit": "ms",
            "extra": "min 827.87ms, stddev 2.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 23.65,
            "unit": "ms",
            "extra": "min 22.01ms, stddev 2.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 811.99,
            "unit": "ms",
            "extra": "min 809.7ms, stddev 1.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.09,
            "unit": "ms",
            "extra": "min 31.45ms, stddev 1.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.4ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 668.69,
            "unit": "ms",
            "extra": "min 666.32ms, stddev 2.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 619.85,
            "unit": "ms",
            "extra": "min 612.13ms, stddev 42.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "neriumpete",
            "username": "cargopete",
            "email": "pavlovskipetko@protonmail.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "595df0d0ab73fbd64d8fb9df335f52ae976d3e1e",
          "message": "Find aave v3 debt tokens from their mint log and handle stable debt mints",
          "timestamp": "2026-11-17T16:52:01Z",
          "url": "https://github.com/rotki/rotki/commit/595df0d0ab73fbd64d8fb9df335f52ae976d3e1e"
        },
        "date": 1795079963687,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2720.44,
            "unit": "ms",
            "extra": "min 2717.91ms, stddev 2057.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1211.87,
            "unit": "ms",
            "extra": "min 1206.62ms, stddev 442.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.8,
            "unit": "ms",
            "extra": "min 6.48ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 42.41,
            "unit": "ms",
            "extra": "min 39.56ms, stddev 1.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.41,
            "unit": "ms",
            "extra": "min 2.2ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 130.98,
            "unit": "ms",
            "extra": "min 129.96ms, stddev 0.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 82.89,
            "unit": "ms",
            "extra": "min 82.53ms, stddev 1.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2719.07,
            "unit": "ms",
            "extra": "min 2671.12ms, stddev 22.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1285.21,
            "unit": "ms",
            "extra": "min 1273.99ms, stddev 10.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 993.95,
            "unit": "ms",
            "extra": "min 981.85ms, stddev 5.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 995.21,
            "unit": "ms",
            "extra": "min 981.73ms, stddev 6.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 36.49,
            "unit": "ms",
            "extra": "min 26.45ms, stddev 4.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 974.02,
            "unit": "ms",
            "extra": "min 955.79ms, stddev 9.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 43.96,
            "unit": "ms",
            "extra": "min 39.4ms, stddev 2.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.29ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 874.72,
            "unit": "ms",
            "extra": "min 863.45ms, stddev 6.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 781.31,
            "unit": "ms",
            "extra": "min 762.95ms, stddev 10.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed4db5ed570859d0c2d7fb91d5f9c0fd679a5151",
          "message": "Merge pull request #13711 from yabirgb/connext\n\nAdd Connext NXTP bridge decoder",
          "timestamp": "2026-11-19T17:09:31Z",
          "url": "https://github.com/rotki/rotki/commit/ed4db5ed570859d0c2d7fb91d5f9c0fd679a5151"
        },
        "date": 1795165311648,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2669.7,
            "unit": "ms",
            "extra": "min 2606.04ms, stddev 1916.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1189.15,
            "unit": "ms",
            "extra": "min 1183.9ms, stddev 440.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.52,
            "unit": "ms",
            "extra": "min 6.28ms, stddev 0.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.06,
            "unit": "ms",
            "extra": "min 38.69ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.29,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.45,
            "unit": "ms",
            "extra": "min 121.58ms, stddev 0.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 80.13,
            "unit": "ms",
            "extra": "min 79.44ms, stddev 0.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2608.4,
            "unit": "ms",
            "extra": "min 2605.33ms, stddev 23.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1259.93,
            "unit": "ms",
            "extra": "min 1255.12ms, stddev 4.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 979.33,
            "unit": "ms",
            "extra": "min 976.51ms, stddev 6.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 981.26,
            "unit": "ms",
            "extra": "min 976.16ms, stddev 3.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 25.44,
            "unit": "ms",
            "extra": "min 25.03ms, stddev 0.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 961.03,
            "unit": "ms",
            "extra": "min 956.56ms, stddev 6.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 39.21,
            "unit": "ms",
            "extra": "min 39.03ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.29,
            "unit": "ms",
            "extra": "min 2.25ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 853.18,
            "unit": "ms",
            "extra": "min 851.7ms, stddev 6.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 769.72,
            "unit": "ms",
            "extra": "min 765.55ms, stddev 12.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "neriumpete",
            "username": "cargopete",
            "email": "pavlovskipetko@protonmail.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "ffcbe1cf5eb34af721646cf556ccf92e6c8cb04d",
          "message": "Split the rate limited trade fix into its own changelog entry",
          "timestamp": "2026-11-17T11:41:52Z",
          "url": "https://github.com/rotki/rotki/commit/ffcbe1cf5eb34af721646cf556ccf92e6c8cb04d"
        },
        "date": 1795250604157,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2766.34,
            "unit": "ms",
            "extra": "min 2716.41ms, stddev 2031.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1195.14,
            "unit": "ms",
            "extra": "min 1188.42ms, stddev 434.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.46,
            "unit": "ms",
            "extra": "min 6.29ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.27,
            "unit": "ms",
            "extra": "min 39.37ms, stddev 0.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.32,
            "unit": "ms",
            "extra": "min 2.19ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.11,
            "unit": "ms",
            "extra": "min 125.42ms, stddev 1.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 82.86,
            "unit": "ms",
            "extra": "min 79.99ms, stddev 1.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2717.03,
            "unit": "ms",
            "extra": "min 2715.27ms, stddev 22.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1272.5,
            "unit": "ms",
            "extra": "min 1258.47ms, stddev 8.51ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 984.21,
            "unit": "ms",
            "extra": "min 981.82ms, stddev 2.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 987.05,
            "unit": "ms",
            "extra": "min 982.12ms, stddev 3.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 28.86,
            "unit": "ms",
            "extra": "min 26.6ms, stddev 1.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 964.75,
            "unit": "ms",
            "extra": "min 959.87ms, stddev 2.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.46,
            "unit": "ms",
            "extra": "min 39.86ms, stddev 1.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.26ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 870.32,
            "unit": "ms",
            "extra": "min 865.88ms, stddev 3.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 771.3,
            "unit": "ms",
            "extra": "min 768.55ms, stddev 5.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "dd0a43a2bbe4dec3819ffe315bac7ee4f4828476",
          "message": "perf: skip wallet observations without flag\n\nEVM balance refreshes wrote wallet balance observations for every\naccount and queried token, and token detection wrote them too, in their\nown write transactions. Only the experimental accounting update reads\nthem (reconciliation and the current balance mismatch detector), so\nwithout ROTKI_ACCOUNTING_UPDATE every refresh paid for rows that nothing\nreads.\n\nSkip the writes unless the accounting update is enabled. A missing\nobservation already means unknown coverage, so turning the flag on later\nis safe: the next balance refresh fills them in.\n\nLLM-Model: anthropic/claude-opus-5-5\nHarness: Claude Code 2.1.330",
          "timestamp": "2026-11-21T22:26:26Z",
          "url": "https://github.com/rotki/rotki/commit/dd0a43a2bbe4dec3819ffe315bac7ee4f4828476"
        },
        "date": 1795336886220,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2456.31,
            "unit": "ms",
            "extra": "min 2352.33ms, stddev 1833.71ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1094.53,
            "unit": "ms",
            "extra": "min 1075.17ms, stddev 386.05ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.08,
            "unit": "ms",
            "extra": "min 5.9ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 36.83,
            "unit": "ms",
            "extra": "min 36.56ms, stddev 0.4ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.25ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 104.52,
            "unit": "ms",
            "extra": "min 103.48ms, stddev 1.68ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 65.79,
            "unit": "ms",
            "extra": "min 64.92ms, stddev 0.86ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2354.22,
            "unit": "ms",
            "extra": "min 2300.28ms, stddev 29.7ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1144.93,
            "unit": "ms",
            "extra": "min 1140.7ms, stddev 6.29ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 981.01,
            "unit": "ms",
            "extra": "min 973.51ms, stddev 7.97ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 978.06,
            "unit": "ms",
            "extra": "min 975.59ms, stddev 5.69ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 28.41,
            "unit": "ms",
            "extra": "min 27.07ms, stddev 1.31ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 957.63,
            "unit": "ms",
            "extra": "min 953.09ms, stddev 3.91ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 37.2,
            "unit": "ms",
            "extra": "min 36.99ms, stddev 0.91ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 2.16ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.98,
            "unit": "ms",
            "extra": "min 1.82ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 791.56,
            "unit": "ms",
            "extra": "min 790.72ms, stddev 3.46ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 701.35,
            "unit": "ms",
            "extra": "min 699.34ms, stddev 2.89ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "bcae2b1c680e58f5b0b477913976b6d38497f8a4",
          "message": "perf: index customized event lookup\n\n_write_tx_events looked up previously customized event positions with\nname LIKE 'customized_event_original_<gid>_%'. LIKE is case-insensitive,\nso SQLite cannot use the key_value_cache primary key index and scans the\nwhole table for every decoded transaction write. Look up the exact keys\nof the transaction's events with name IN (...) instead, which is an index\nsearch: 1.90ms -> 0.003ms per tx with 20k cached rows.\n\nLLM-Model: anthropic/claude-opus-5-5\nHarness: Claude Code 2.1.330",
          "timestamp": "2026-11-23T06:40:24Z",
          "url": "https://github.com/rotki/rotki/commit/bcae2b1c680e58f5b0b477913976b6d38497f8a4"
        },
        "date": 1795426722968,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2145.24,
            "unit": "ms",
            "extra": "min 2092.14ms, stddev 1637.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1065.12,
            "unit": "ms",
            "extra": "min 955.35ms, stddev 318.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.79,
            "unit": "ms",
            "extra": "min 4.68ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 31.37,
            "unit": "ms",
            "extra": "min 31.16ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.76,
            "unit": "ms",
            "extra": "min 1.61ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.41,
            "unit": "ms",
            "extra": "min 1.4ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 85.15,
            "unit": "ms",
            "extra": "min 84.25ms, stddev 1.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 55.24,
            "unit": "ms",
            "extra": "min 54.9ms, stddev 0.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2092.76,
            "unit": "ms",
            "extra": "min 2091.88ms, stddev 22.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1022.51,
            "unit": "ms",
            "extra": "min 1017.43ms, stddev 5.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 829.49,
            "unit": "ms",
            "extra": "min 826.09ms, stddev 3.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 829.37,
            "unit": "ms",
            "extra": "min 826.64ms, stddev 2.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 23.2,
            "unit": "ms",
            "extra": "min 21.16ms, stddev 3.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 811.38,
            "unit": "ms",
            "extra": "min 807.14ms, stddev 2.51ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 31.88,
            "unit": "ms",
            "extra": "min 31.66ms, stddev 0.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.72,
            "unit": "ms",
            "extra": "min 1.71ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.53,
            "unit": "ms",
            "extra": "min 1.44ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 672.02,
            "unit": "ms",
            "extra": "min 670.76ms, stddev 2.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 612.07,
            "unit": "ms",
            "extra": "min 609.86ms, stddev 6.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "a5fe53f0439cb4b27a126e4a42aca7dc9632da4a",
          "message": "fix: keep the origin port check behind proxies\n\nRevert the portless Host relaxation. A Host without a port is also what\na browser sends for a server reached directly on port 80/443, so the\nrelaxation let any other port on the same hostname write to the API.\n\nRecommend only `proxy_set_header Host $http_host;` in the changelog, as\nthe docs and the 1.44.3 release notes already do, and pin the behaviour\nin the reverse proxy test.",
          "timestamp": "2026-11-24T08:47:34Z",
          "url": "https://github.com/rotki/rotki/commit/a5fe53f0439cb4b27a126e4a42aca7dc9632da4a"
        },
        "date": 1795519979667,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2729.89,
            "unit": "ms",
            "extra": "min 2716.97ms, stddev 2121.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1273.53,
            "unit": "ms",
            "extra": "min 1254.06ms, stddev 418.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.59,
            "unit": "ms",
            "extra": "min 6.31ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.13,
            "unit": "ms",
            "extra": "min 39.82ms, stddev 0.84ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.35,
            "unit": "ms",
            "extra": "min 2.16ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.01,
            "unit": "ms",
            "extra": "min 123.09ms, stddev 2.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 83.27,
            "unit": "ms",
            "extra": "min 81.4ms, stddev 1.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2718.79,
            "unit": "ms",
            "extra": "min 2662.34ms, stddev 73.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1341.58,
            "unit": "ms",
            "extra": "min 1312.75ms, stddev 18.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 983.73,
            "unit": "ms",
            "extra": "min 982.71ms, stddev 4.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 985.21,
            "unit": "ms",
            "extra": "min 982.33ms, stddev 3.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 29.08,
            "unit": "ms",
            "extra": "min 26.33ms, stddev 4.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 962.55,
            "unit": "ms",
            "extra": "min 957.59ms, stddev 6.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.12,
            "unit": "ms",
            "extra": "min 39.62ms, stddev 0.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.2,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 863.21,
            "unit": "ms",
            "extra": "min 861.24ms, stddev 2.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 769.44,
            "unit": "ms",
            "extra": "min 755.91ms, stddev 6.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Lefteris Karapetsas",
            "username": "LefterisJP",
            "email": "lefteris@refu.co"
          },
          "id": "a5fe53f0439cb4b27a126e4a42aca7dc9632da4a",
          "message": "fix: keep the origin port check behind proxies\n\nRevert the portless Host relaxation. A Host without a port is also what\na browser sends for a server reached directly on port 80/443, so the\nrelaxation let any other port on the same hostname write to the API.\n\nRecommend only `proxy_set_header Host $http_host;` in the changelog, as\nthe docs and the 1.44.3 release notes already do, and pin the behaviour\nin the reverse proxy test.",
          "timestamp": "2026-11-24T08:47:34Z",
          "url": "https://github.com/rotki/rotki/commit/a5fe53f0439cb4b27a126e4a42aca7dc9632da4a"
        },
        "date": 1795601986135,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2719.2,
            "unit": "ms",
            "extra": "min 2717.74ms, stddev 2034.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1274.51,
            "unit": "ms",
            "extra": "min 1244.79ms, stddev 420.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.59,
            "unit": "ms",
            "extra": "min 6.37ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.16,
            "unit": "ms",
            "extra": "min 40.27ms, stddev 0.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.41,
            "unit": "ms",
            "extra": "min 2.24ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.96,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.86,
            "unit": "ms",
            "extra": "min 120.02ms, stddev 1.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 80.58,
            "unit": "ms",
            "extra": "min 79.98ms, stddev 0.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2663.81,
            "unit": "ms",
            "extra": "min 2659.39ms, stddev 32.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1319.02,
            "unit": "ms",
            "extra": "min 1303.36ms, stddev 9.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 979.89,
            "unit": "ms",
            "extra": "min 971.14ms, stddev 4.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 980.14,
            "unit": "ms",
            "extra": "min 977.42ms, stddev 2.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 26.23,
            "unit": "ms",
            "extra": "min 25.95ms, stddev 4.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 960.69,
            "unit": "ms",
            "extra": "min 950.26ms, stddev 6.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.71,
            "unit": "ms",
            "extra": "min 38.94ms, stddev 1.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.4,
            "unit": "ms",
            "extra": "min 2.35ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 858.74,
            "unit": "ms",
            "extra": "min 842.8ms, stddev 7.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 754.44,
            "unit": "ms",
            "extra": "min 753.63ms, stddev 2.84ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "71a4f0da1cbb90f08078ac32a5779af6e4c1fadf",
          "message": "fix: clear staking rate limit waits once they end\n\nThe rate limit line in the task dock stayed up after the wait was over:\nthe backend only cleared it with the next progress frame, and the\nbeaconcha.in block productions path fetches every page before it sends\none. The backend now sends a frame with no wait right after each sleep.\n\nThe dock text puts the seconds first so the dock does not cut them off,\nand a zero second wait is not shown. The frame schema accepts only the\ntwo staking query types, which replaces the runtime check, and the wait\ndetail is published only when it changes, since every publish re-runs\nevery dock row's detail.\n\nLLM-Model: anthropic/claude-opus-5-5\nHarness: Claude Code 2.1.330",
          "timestamp": "2026-11-25T14:32:22Z",
          "url": "https://github.com/rotki/rotki/commit/71a4f0da1cbb90f08078ac32a5779af6e4c1fadf"
        },
        "date": 1795687170754,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1897.31,
            "unit": "ms",
            "extra": "min 1790.18ms, stddev 1538.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 834.31,
            "unit": "ms",
            "extra": "min 811.42ms, stddev 281.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.24,
            "unit": "ms",
            "extra": "min 3.76ms, stddev 0.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 28.13,
            "unit": "ms",
            "extra": "min 25.02ms, stddev 2.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.47,
            "unit": "ms",
            "extra": "min 1.38ms, stddev 0.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.23,
            "unit": "ms",
            "extra": "min 1.1ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 71.25,
            "unit": "ms",
            "extra": "min 68.65ms, stddev 5.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 49.71,
            "unit": "ms",
            "extra": "min 43.34ms, stddev 3.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1840.87,
            "unit": "ms",
            "extra": "min 1791.4ms, stddev 28.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 852.68,
            "unit": "ms",
            "extra": "min 772.7ms, stddev 42.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 614.46,
            "unit": "ms",
            "extra": "min 611.58ms, stddev 2.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 618.88,
            "unit": "ms",
            "extra": "min 616.3ms, stddev 5.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 33.97,
            "unit": "ms",
            "extra": "min 30.63ms, stddev 2.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 606.86,
            "unit": "ms",
            "extra": "min 601.01ms, stddev 4.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 29,
            "unit": "ms",
            "extra": "min 28.48ms, stddev 1.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.39ms, stddev 0.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.15,
            "unit": "ms",
            "extra": "min 1.1ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 516.89,
            "unit": "ms",
            "extra": "min 512.9ms, stddev 7.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 454.94,
            "unit": "ms",
            "extra": "min 446.76ms, stddev 13.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "ea4d5eb4a7f3950867b177dce4fe2046dd7e4f13",
          "message": "test(frontend): cover each dash fallback in tx conflicts\n\nThe no-reason test passed on the last-error dash alone, and no row\nlacked a timestamp, so the timestamp fallback never rendered. Each\ntest now leaves exactly one dash source empty.\n\nLLM-Model: anthropic/claude-opus-5-5\nHarness: Claude Code 2.1.330",
          "timestamp": "2026-11-26T18:05:15Z",
          "url": "https://github.com/rotki/rotki/commit/ea4d5eb4a7f3950867b177dce4fe2046dd7e4f13"
        },
        "date": 1795773816454,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2660.88,
            "unit": "ms",
            "extra": "min 2607.19ms, stddev 2031.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1238.31,
            "unit": "ms",
            "extra": "min 1226.38ms, stddev 417.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.52,
            "unit": "ms",
            "extra": "min 6.25ms, stddev 0.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.33,
            "unit": "ms",
            "extra": "min 38.29ms, stddev 2.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.3,
            "unit": "ms",
            "extra": "min 2.27ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.39,
            "unit": "ms",
            "extra": "min 119.86ms, stddev 1.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 76.09,
            "unit": "ms",
            "extra": "min 74.85ms, stddev 1.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2617.03,
            "unit": "ms",
            "extra": "min 2606.78ms, stddev 26.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1309.25,
            "unit": "ms",
            "extra": "min 1303.54ms, stddev 5.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 972.37,
            "unit": "ms",
            "extra": "min 968.4ms, stddev 4.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 974.32,
            "unit": "ms",
            "extra": "min 968.57ms, stddev 4.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 25.42,
            "unit": "ms",
            "extra": "min 24.99ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 949.45,
            "unit": "ms",
            "extra": "min 945.23ms, stddev 2.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 38.96,
            "unit": "ms",
            "extra": "min 38.7ms, stddev 0.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 2.2ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 854.62,
            "unit": "ms",
            "extra": "min 852.98ms, stddev 1.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 735.74,
            "unit": "ms",
            "extra": "min 735.44ms, stddev 1.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b5b3f6a47430ca17af8a6ed47c950d4215a64b44",
          "message": "Merge pull request #13767 from yabirgb/cost-basis-stalled-reason\n\nShow stalled cost basis reason in Task Center",
          "timestamp": "2026-11-27T18:38:30Z",
          "url": "https://github.com/rotki/rotki/commit/b5b3f6a47430ca17af8a6ed47c950d4215a64b44"
        },
        "date": 1795857631150,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2763.44,
            "unit": "ms",
            "extra": "min 2714.65ms, stddev 2019.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1265.89,
            "unit": "ms",
            "extra": "min 1238.42ms, stddev 416.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.44,
            "unit": "ms",
            "extra": "min 6.34ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.4,
            "unit": "ms",
            "extra": "min 38.75ms, stddev 0.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 2.2ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 120.69,
            "unit": "ms",
            "extra": "min 119.57ms, stddev 0.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 76.32,
            "unit": "ms",
            "extra": "min 76.17ms, stddev 0.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2712.17,
            "unit": "ms",
            "extra": "min 2710.31ms, stddev 22.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1326.96,
            "unit": "ms",
            "extra": "min 1323.78ms, stddev 5.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 977.83,
            "unit": "ms",
            "extra": "min 976.47ms, stddev 2.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 979.64,
            "unit": "ms",
            "extra": "min 976.52ms, stddev 2.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 25.74,
            "unit": "ms",
            "extra": "min 25.5ms, stddev 0.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 958.21,
            "unit": "ms",
            "extra": "min 953.94ms, stddev 2.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 39.01,
            "unit": "ms",
            "extra": "min 38.72ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.3,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 852.86,
            "unit": "ms",
            "extra": "min 850.86ms, stddev 3.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 739.02,
            "unit": "ms",
            "extra": "min 736.89ms, stddev 1.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b5b3f6a47430ca17af8a6ed47c950d4215a64b44",
          "message": "Merge pull request #13767 from yabirgb/cost-basis-stalled-reason\n\nShow stalled cost basis reason in Task Center",
          "timestamp": "2026-11-27T18:38:30Z",
          "url": "https://github.com/rotki/rotki/commit/b5b3f6a47430ca17af8a6ed47c950d4215a64b44"
        },
        "date": 1795943692612,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2214.26,
            "unit": "ms",
            "extra": "min 2199.93ms, stddev 1661.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1041.88,
            "unit": "ms",
            "extra": "min 995.11ms, stddev 335.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.99,
            "unit": "ms",
            "extra": "min 4.81ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.49,
            "unit": "ms",
            "extra": "min 31.88ms, stddev 0.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.79,
            "unit": "ms",
            "extra": "min 1.7ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.56,
            "unit": "ms",
            "extra": "min 1.41ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.57,
            "unit": "ms",
            "extra": "min 85.38ms, stddev 0.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 56.37,
            "unit": "ms",
            "extra": "min 54.65ms, stddev 64.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2200.83,
            "unit": "ms",
            "extra": "min 2197.65ms, stddev 28.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1067.73,
            "unit": "ms",
            "extra": "min 1043.19ms, stddev 106.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 843.45,
            "unit": "ms",
            "extra": "min 833.11ms, stddev 8.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 837.72,
            "unit": "ms",
            "extra": "min 835.13ms, stddev 2.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 26.18,
            "unit": "ms",
            "extra": "min 25.56ms, stddev 4.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 822.42,
            "unit": "ms",
            "extra": "min 816.79ms, stddev 3.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 33.3,
            "unit": "ms",
            "extra": "min 32.9ms, stddev 1.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.79,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.43ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 680.74,
            "unit": "ms",
            "extra": "min 678.45ms, stddev 3.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 619.65,
            "unit": "ms",
            "extra": "min 597.08ms, stddev 12.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yabir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "Yabir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "id": "edd9e03c4508827342a013fd57018623572d6bca",
          "message": "Merge branch 'bugfixes' into develop\n\nResolve merge conflicts in changelog, imports, Uphold importer, and\ntest_find_asset_with_no_api_oracles (keeping bugfixes' A_LINK\nUniswap-only oracle test). Update new bugfixes code and tests to\ndevelop's LOCATION_* constants and gas event auto-notes conventions.\n\nLLM-Model: google/gemini-4-neon-high\nHarness: Antigravity 2.36.0",
          "timestamp": "2026-11-30T10:08:53Z",
          "url": "https://github.com/rotki/rotki/commit/edd9e03c4508827342a013fd57018623572d6bca"
        },
        "date": 1796034417432,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2710.17,
            "unit": "ms",
            "extra": "min 2660.72ms, stddev 2041.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1250.41,
            "unit": "ms",
            "extra": "min 1244.21ms, stddev 424.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.48,
            "unit": "ms",
            "extra": "min 6.43ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.22,
            "unit": "ms",
            "extra": "min 39.14ms, stddev 0.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.36,
            "unit": "ms",
            "extra": "min 2.22ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.85,
            "unit": "ms",
            "extra": "min 120.69ms, stddev 1.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 77.26,
            "unit": "ms",
            "extra": "min 76.65ms, stddev 0.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2670.24,
            "unit": "ms",
            "extra": "min 2660.69ms, stddev 25.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1322.32,
            "unit": "ms",
            "extra": "min 1316.31ms, stddev 5.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 978.7,
            "unit": "ms",
            "extra": "min 975.51ms, stddev 7.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 978.9,
            "unit": "ms",
            "extra": "min 977.46ms, stddev 6.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 26.1,
            "unit": "ms",
            "extra": "min 25.53ms, stddev 2.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 954.59,
            "unit": "ms",
            "extra": "min 949.32ms, stddev 4.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.03,
            "unit": "ms",
            "extra": "min 39.25ms, stddev 0.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.31,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 856.73,
            "unit": "ms",
            "extra": "min 854.13ms, stddev 4.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 743.65,
            "unit": "ms",
            "extra": "min 739.72ms, stddev 2.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "id": "be6f4cc55e747ac0d92bda9160f23067e4db44cb",
          "message": "docs(packaging): list what windows signing needs\n\nThe prerequisites missed two things found while signing on a fresh\nWindows 10 machine: the YubiKey Smart Card Minidriver, and that the\nsigning has to happen at the console. Over SSH the YubiKey's\ncertificate never appears in the certificate store and signtool cannot\nshow its PIN dialog. Link the machine setup page on the docs site.\n\nLLM-Model: anthropic/claude-opus-5-5\nHarness: Claude Code 2.1.330",
          "timestamp": "2026-12-01T16:57:13Z",
          "url": "https://github.com/rotki/rotki/commit/be6f4cc55e747ac0d92bda9160f23067e4db44cb"
        },
        "date": 1796147995798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2254.7,
            "unit": "ms",
            "extra": "min 2200.32ms, stddev 1728.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1095.03,
            "unit": "ms",
            "extra": "min 987.14ms, stddev 344.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.34,
            "unit": "ms",
            "extra": "min 4.77ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 34.21,
            "unit": "ms",
            "extra": "min 32.25ms, stddev 1.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.81,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.53,
            "unit": "ms",
            "extra": "min 1.46ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 89.41,
            "unit": "ms",
            "extra": "min 87.03ms, stddev 1.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 59.34,
            "unit": "ms",
            "extra": "min 57.61ms, stddev 1.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2263.5,
            "unit": "ms",
            "extra": "min 2147.42ms, stddev 93.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1085.23,
            "unit": "ms",
            "extra": "min 1054.46ms, stddev 21.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 841.76,
            "unit": "ms",
            "extra": "min 840.2ms, stddev 6.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 843.98,
            "unit": "ms",
            "extra": "min 839.67ms, stddev 5.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 31.26,
            "unit": "ms",
            "extra": "min 27.47ms, stddev 2.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 824.83,
            "unit": "ms",
            "extra": "min 822.36ms, stddev 5.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 35.87,
            "unit": "ms",
            "extra": "min 33.66ms, stddev 1.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.91,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.63,
            "unit": "ms",
            "extra": "min 1.44ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 691.15,
            "unit": "ms",
            "extra": "min 689.91ms, stddev 3.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 628.49,
            "unit": "ms",
            "extra": "min 617.81ms, stddev 76.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "255ea5af64106a10bdcd6e47c07eadefeaa2805f",
          "message": "Merge pull request #13800 from yabirgb/feat/cost-basis-reprocessing-task\n\nAdd cost-basis-only reprocessing task",
          "timestamp": "2026-12-02T16:35:35Z",
          "url": "https://github.com/rotki/rotki/commit/255ea5af64106a10bdcd6e47c07eadefeaa2805f"
        },
        "date": 1796253375225,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2614.68,
            "unit": "ms",
            "extra": "min 2407.56ms, stddev 1922.98ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1189.72,
            "unit": "ms",
            "extra": "min 1177.71ms, stddev 395.46ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.22,
            "unit": "ms",
            "extra": "min 5.95ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 38.72,
            "unit": "ms",
            "extra": "min 37.7ms, stddev 0.67ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.4,
            "unit": "ms",
            "extra": "min 2.23ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 107.64,
            "unit": "ms",
            "extra": "min 104.48ms, stddev 1.84ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 68.02,
            "unit": "ms",
            "extra": "min 65.88ms, stddev 1.22ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2408.9,
            "unit": "ms",
            "extra": "min 2406.47ms, stddev 23.86ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1242.87,
            "unit": "ms",
            "extra": "min 1238.66ms, stddev 5.88ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 997.18,
            "unit": "ms",
            "extra": "min 993.68ms, stddev 2.0ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 997.4,
            "unit": "ms",
            "extra": "min 992.93ms, stddev 3.17ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 33.72,
            "unit": "ms",
            "extra": "min 31.32ms, stddev 1.95ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 975.2,
            "unit": "ms",
            "extra": "min 969.64ms, stddev 4.19ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 38.76,
            "unit": "ms",
            "extra": "min 38.55ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.44,
            "unit": "ms",
            "extra": "min 2.26ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 807.43,
            "unit": "ms",
            "extra": "min 803.03ms, stddev 3.9ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 713.12,
            "unit": "ms",
            "extra": "min 709.12ms, stddev 5.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Konstantinos Paparas",
            "username": "kelsos",
            "email": "kelsos86@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "36d3f1d3b058135f7aa90f0781cd75e728548431",
          "message": "Merge pull request #13815 from yabirgb/bridge_movement_matching_order\n\nRun bridge & asset movement matching before historical balances and cost basis",
          "timestamp": "2026-12-03T15:47:16Z",
          "url": "https://github.com/rotki/rotki/commit/36d3f1d3b058135f7aa90f0781cd75e728548431"
        },
        "date": 1796351315614,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2618.52,
            "unit": "ms",
            "extra": "min 2567.54ms, stddev 1974.9ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1283.2,
            "unit": "ms",
            "extra": "min 1235.63ms, stddev 377.68ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.27,
            "unit": "ms",
            "extra": "min 6.97ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.99,
            "unit": "ms",
            "extra": "min 40.89ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.85,
            "unit": "ms",
            "extra": "min 2.57ms, stddev 0.23ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 117.82,
            "unit": "ms",
            "extra": "min 117.02ms, stddev 0.67ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 73.61,
            "unit": "ms",
            "extra": "min 73.48ms, stddev 0.73ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2619.62,
            "unit": "ms",
            "extra": "min 2564.27ms, stddev 25.3ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1323.24,
            "unit": "ms",
            "extra": "min 1305.37ms, stddev 12.6ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1013.32,
            "unit": "ms",
            "extra": "min 1009.68ms, stddev 3.26ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1011.49,
            "unit": "ms",
            "extra": "min 1009.35ms, stddev 3.03ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 36.37,
            "unit": "ms",
            "extra": "min 35.63ms, stddev 0.81ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 988.32,
            "unit": "ms",
            "extra": "min 987.48ms, stddev 1.5ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.5,
            "unit": "ms",
            "extra": "min 40.43ms, stddev 0.62ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.85,
            "unit": "ms",
            "extra": "min 2.72ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.31,
            "unit": "ms",
            "extra": "min 2.21ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 849.77,
            "unit": "ms",
            "extra": "min 843.94ms, stddev 4.73ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 715.55,
            "unit": "ms",
            "extra": "min 710.56ms, stddev 3.47ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "192463f147a287b721d962185b4163cf357a496e",
          "message": "Merge pull request #13823 from kelsos/chore/bump-pysqlcipher3",
          "timestamp": "2026-12-04T17:52:46Z",
          "url": "https://github.com/rotki/rotki/commit/192463f147a287b721d962185b4163cf357a496e"
        },
        "date": 1796463762554,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1736.81,
            "unit": "ms",
            "extra": "min 1726.76ms, stddev 1304.83ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 878.24,
            "unit": "ms",
            "extra": "min 850.34ms, stddev 271.31ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.53,
            "unit": "ms",
            "extra": "min 4.41ms, stddev 0.28ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 27.02,
            "unit": "ms",
            "extra": "min 26.36ms, stddev 1.44ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.75,
            "unit": "ms",
            "extra": "min 1.59ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.5,
            "unit": "ms",
            "extra": "min 1.36ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 72.17,
            "unit": "ms",
            "extra": "min 71.53ms, stddev 4.86ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 45.97,
            "unit": "ms",
            "extra": "min 45.4ms, stddev 1.41ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1733.38,
            "unit": "ms",
            "extra": "min 1727.8ms, stddev 51.36ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 919.44,
            "unit": "ms",
            "extra": "min 903.77ms, stddev 13.03ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 693.71,
            "unit": "ms",
            "extra": "min 671.61ms, stddev 21.49ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 695.74,
            "unit": "ms",
            "extra": "min 672.9ms, stddev 13.34ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 19.11,
            "unit": "ms",
            "extra": "min 19.0ms, stddev 0.84ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 673.84,
            "unit": "ms",
            "extra": "min 666.56ms, stddev 6.26ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 27.76,
            "unit": "ms",
            "extra": "min 26.76ms, stddev 1.49ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.83,
            "unit": "ms",
            "extra": "min 1.68ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.57,
            "unit": "ms",
            "extra": "min 1.36ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 577.33,
            "unit": "ms",
            "extra": "min 575.04ms, stddev 14.91ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 504.63,
            "unit": "ms",
            "extra": "min 499.93ms, stddev 5.99ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "192463f147a287b721d962185b4163cf357a496e",
          "message": "Merge pull request #13823 from kelsos/chore/bump-pysqlcipher3",
          "timestamp": "2026-12-04T17:52:46Z",
          "url": "https://github.com/rotki/rotki/commit/192463f147a287b721d962185b4163cf357a496e"
        },
        "date": 1796548928561,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1840.84,
            "unit": "ms",
            "extra": "min 1791.71ms, stddev 1653.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 760.62,
            "unit": "ms",
            "extra": "min 747.2ms, stddev 355.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.6,
            "unit": "ms",
            "extra": "min 4.35ms, stddev 0.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 28.64,
            "unit": "ms",
            "extra": "min 28.36ms, stddev 0.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.5ms, stddev 0.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.41,
            "unit": "ms",
            "extra": "min 1.14ms, stddev 0.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 77.57,
            "unit": "ms",
            "extra": "min 74.06ms, stddev 6.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 46.45,
            "unit": "ms",
            "extra": "min 44.01ms, stddev 122.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1738.69,
            "unit": "ms",
            "extra": "min 1631.9ms, stddev 79.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 777.36,
            "unit": "ms",
            "extra": "min 761.77ms, stddev 13.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 582.52,
            "unit": "ms",
            "extra": "min 573.61ms, stddev 7.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 576.73,
            "unit": "ms",
            "extra": "min 573.94ms, stddev 6.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 17.13,
            "unit": "ms",
            "extra": "min 16.77ms, stddev 6.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 572.97,
            "unit": "ms",
            "extra": "min 557.55ms, stddev 9.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 26.45,
            "unit": "ms",
            "extra": "min 24.73ms, stddev 1.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.4,
            "unit": "ms",
            "extra": "min 1.38ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.12,
            "unit": "ms",
            "extra": "min 1.09ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 495.76,
            "unit": "ms",
            "extra": "min 489.36ms, stddev 4.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 434.14,
            "unit": "ms",
            "extra": "min 429.15ms, stddev 6.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7e67b8c6bd5438b2905bca18b84d5579120265b5",
          "message": "Merge pull request #13828 from yabirgb/fix/evm-account-deletion-test-race\n\nFix race in EVM account deletion cancellation test",
          "timestamp": "2026-12-07T09:43:43Z",
          "url": "https://github.com/rotki/rotki/commit/7e67b8c6bd5438b2905bca18b84d5579120265b5"
        },
        "date": 1796639167409,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2718.22,
            "unit": "ms",
            "extra": "min 2660.49ms, stddev 1957.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1244.49,
            "unit": "ms",
            "extra": "min 1236.98ms, stddev 419.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.75,
            "unit": "ms",
            "extra": "min 6.34ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.64,
            "unit": "ms",
            "extra": "min 39.41ms, stddev 0.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.37,
            "unit": "ms",
            "extra": "min 2.16ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.64,
            "unit": "ms",
            "extra": "min 120.67ms, stddev 2.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 77.35,
            "unit": "ms",
            "extra": "min 76.25ms, stddev 1.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2666.26,
            "unit": "ms",
            "extra": "min 2661.22ms, stddev 21.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1319.04,
            "unit": "ms",
            "extra": "min 1310.44ms, stddev 10.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 920.47,
            "unit": "ms",
            "extra": "min 917.94ms, stddev 2.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 920.01,
            "unit": "ms",
            "extra": "min 918.58ms, stddev 2.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 23.33,
            "unit": "ms",
            "extra": "min 22.93ms, stddev 0.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 903.1,
            "unit": "ms",
            "extra": "min 899.59ms, stddev 2.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 39.42,
            "unit": "ms",
            "extra": "min 39.09ms, stddev 0.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.33,
            "unit": "ms",
            "extra": "min 2.29ms, stddev 0.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 847.06,
            "unit": "ms",
            "extra": "min 843.44ms, stddev 1.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 728.53,
            "unit": "ms",
            "extra": "min 727.47ms, stddev 0.51ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a74e6f0db8cfbbe8748f3a2df26365809c99def4",
          "message": "Merge pull request #13829 from yabirgb/dust_negative_balance_threshold\n\nAdd configurable dust negative balance threshold",
          "timestamp": "2026-12-08T11:35:39Z",
          "url": "https://github.com/rotki/rotki/commit/a74e6f0db8cfbbe8748f3a2df26365809c99def4"
        },
        "date": 1796732259432,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2354.67,
            "unit": "ms",
            "extra": "min 2303.77ms, stddev 1680.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1065.23,
            "unit": "ms",
            "extra": "min 1035.95ms, stddev 339.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.6,
            "unit": "ms",
            "extra": "min 5.06ms, stddev 0.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 35.1,
            "unit": "ms",
            "extra": "min 34.16ms, stddev 1.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.48,
            "unit": "ms",
            "extra": "min 1.42ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 93.74,
            "unit": "ms",
            "extra": "min 88.57ms, stddev 2.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 57.32,
            "unit": "ms",
            "extra": "min 56.35ms, stddev 0.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2252.9,
            "unit": "ms",
            "extra": "min 2200.68ms, stddev 56.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1093.8,
            "unit": "ms",
            "extra": "min 1063.92ms, stddev 13.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 798.17,
            "unit": "ms",
            "extra": "min 795.56ms, stddev 2.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 798.84,
            "unit": "ms",
            "extra": "min 791.1ms, stddev 5.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 29.87,
            "unit": "ms",
            "extra": "min 27.95ms, stddev 3.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 781.22,
            "unit": "ms",
            "extra": "min 774.57ms, stddev 5.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 34.29,
            "unit": "ms",
            "extra": "min 32.63ms, stddev 2.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 1.67ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.57,
            "unit": "ms",
            "extra": "min 1.4ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 670.13,
            "unit": "ms",
            "extra": "min 668.15ms, stddev 6.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 593.08,
            "unit": "ms",
            "extra": "min 579.99ms, stddev 95.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8cb0bc96b559ded421b33ac4c72ecaf6d0e9a142",
          "message": "Merge pull request #13839 from yabirgb/remove_pandas_dependency\n\nRemove pandas dependency and optimize with SQLite/stdlib",
          "timestamp": "2026-12-09T11:35:20Z",
          "url": "https://github.com/rotki/rotki/commit/8cb0bc96b559ded421b33ac4c72ecaf6d0e9a142"
        },
        "date": 1796822835596,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1376.88,
            "unit": "ms",
            "extra": "min 1323.16ms, stddev 733.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 724.89,
            "unit": "ms",
            "extra": "min 678.31ms, stddev 287.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.1,
            "unit": "ms",
            "extra": "min 3.8ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 24.68,
            "unit": "ms",
            "extra": "min 23.59ms, stddev 1.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.37,
            "unit": "ms",
            "extra": "min 1.25ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.14,
            "unit": "ms",
            "extra": "min 1.03ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 63.63,
            "unit": "ms",
            "extra": "min 61.77ms, stddev 4.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 38.84,
            "unit": "ms",
            "extra": "min 36.57ms, stddev 2.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1377.65,
            "unit": "ms",
            "extra": "min 1374.79ms, stddev 3.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 741.79,
            "unit": "ms",
            "extra": "min 736.68ms, stddev 10.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 568.12,
            "unit": "ms",
            "extra": "min 563.21ms, stddev 8.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 571.58,
            "unit": "ms",
            "extra": "min 556.08ms, stddev 11.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 20.02,
            "unit": "ms",
            "extra": "min 15.45ms, stddev 5.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 567.15,
            "unit": "ms",
            "extra": "min 552.87ms, stddev 8.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 24.59,
            "unit": "ms",
            "extra": "min 23.96ms, stddev 0.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.44,
            "unit": "ms",
            "extra": "min 1.37ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.21,
            "unit": "ms",
            "extra": "min 1.13ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 482.17,
            "unit": "ms",
            "extra": "min 475.12ms, stddev 8.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 425.82,
            "unit": "ms",
            "extra": "min 419.05ms, stddev 4.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Yábir Benchakhtir",
            "username": "yabirgb",
            "email": "git@yabirgb.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "70658ffe35ac33e72e6649d841de17e3b51651bc",
          "message": "Merge pull request #13858 from kelsos/feat/nft-without-opensea\n\nfeat(evm): discover ERC721 transfers via tokennfttx",
          "timestamp": "2026-12-11T18:46:05Z",
          "url": "https://github.com/rotki/rotki/commit/70658ffe35ac33e72e6649d841de17e3b51651bc"
        },
        "date": 1797091218487,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1734.32,
            "unit": "ms",
            "extra": "min 1732.54ms, stddev 835.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 954.84,
            "unit": "ms",
            "extra": "min 947.62ms, stddev 348.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.05,
            "unit": "ms",
            "extra": "min 4.81ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.58ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.43,
            "unit": "ms",
            "extra": "min 1.38ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 83.32,
            "unit": "ms",
            "extra": "min 83.1ms, stddev 0.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 52.54,
            "unit": "ms",
            "extra": "min 51.96ms, stddev 0.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1733.07,
            "unit": "ms",
            "extra": "min 1732.59ms, stddev 0.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1018.81,
            "unit": "ms",
            "extra": "min 1013.48ms, stddev 3.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 782.56,
            "unit": "ms",
            "extra": "min 778.68ms, stddev 2.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 784.68,
            "unit": "ms",
            "extra": "min 781.32ms, stddev 2.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 19.78,
            "unit": "ms",
            "extra": "min 19.63ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 762.94,
            "unit": "ms",
            "extra": "min 761.38ms, stddev 1.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.75,
            "unit": "ms",
            "extra": "min 1.63ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.53,
            "unit": "ms",
            "extra": "min 1.38ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 656.95,
            "unit": "ms",
            "extra": "min 654.37ms, stddev 4.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 588.06,
            "unit": "ms",
            "extra": "min 586.07ms, stddev 2.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      }
    ]
  }
}