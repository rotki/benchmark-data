window.BENCHMARK_DATA = {
  "lastUpdate": 1798877860856,
  "repoUrl": "https://github.com/rotki/rotki",
  "entries": {
    "rotki backend macro benchmarks (bugfixes)": [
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
        "date": 1781245372545,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1799.61,
            "unit": "ms",
            "extra": "min 1746.63ms, stddev 690.06ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1621.78,
            "unit": "ms",
            "extra": "min 1584.43ms, stddev 299.71ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.98,
            "unit": "ms",
            "extra": "min 45.94ms, stddev 0.07ms"
          },
          {
            "name": "small/asset_search",
            "value": 88.08,
            "unit": "ms",
            "extra": "min 87.01ms, stddev 1.29ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.52ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 129.02,
            "unit": "ms",
            "extra": "min 128.94ms, stddev 0.86ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1798.82,
            "unit": "ms",
            "extra": "min 1745.67ms, stddev 44.4ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1695.37,
            "unit": "ms",
            "extra": "min 1665.16ms, stddev 20.09ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1205.01,
            "unit": "ms",
            "extra": "min 1202.01ms, stddev 4.69ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1205.68,
            "unit": "ms",
            "extra": "min 1200.04ms, stddev 5.51ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1324.25,
            "unit": "ms",
            "extra": "min 1322.22ms, stddev 2.15ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1195.02,
            "unit": "ms",
            "extra": "min 1186.99ms, stddev 5.3ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.98,
            "unit": "ms",
            "extra": "min 86.01ms, stddev 1.86ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.99,
            "unit": "ms",
            "extra": "min 42.87ms, stddev 0.44ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.11,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.5ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2267.95,
            "unit": "ms",
            "extra": "min 2251.0ms, stddev 10.6ms"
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
        "date": 1781330763878,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1854.6,
            "unit": "ms",
            "extra": "min 1799.69ms, stddev 668.29ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1631.54,
            "unit": "ms",
            "extra": "min 1618.71ms, stddev 265.28ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.98,
            "unit": "ms",
            "extra": "min 45.99ms, stddev 0.45ms"
          },
          {
            "name": "small/asset_search",
            "value": 89.96,
            "unit": "ms",
            "extra": "min 87.96ms, stddev 1.16ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.95ms, stddev 0.42ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.52ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 138.96,
            "unit": "ms",
            "extra": "min 137.03ms, stddev 1.27ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1800.82,
            "unit": "ms",
            "extra": "min 1792.8ms, stddev 24.9ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1683.63,
            "unit": "ms",
            "extra": "min 1662.68ms, stddev 12.38ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1126.98,
            "unit": "ms",
            "extra": "min 1123.96ms, stddev 3.86ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1127.05,
            "unit": "ms",
            "extra": "min 1124.97ms, stddev 3.53ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1246.95,
            "unit": "ms",
            "extra": "min 1240.98ms, stddev 6.18ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1110.96,
            "unit": "ms",
            "extra": "min 1108.06ms, stddev 2.53ms"
          },
          {
            "name": "whale/asset_search",
            "value": 89.02,
            "unit": "ms",
            "extra": "min 88.04ms, stddev 0.82ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.87ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.04,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.41ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2123.12,
            "unit": "ms",
            "extra": "min 2115.96ms, stddev 4.88ms"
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
        "date": 1781418283245,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1853.63,
            "unit": "ms",
            "extra": "min 1799.53ms, stddev 672.15ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1619.91,
            "unit": "ms",
            "extra": "min 1612.37ms, stddev 267.74ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.96,
            "unit": "ms",
            "extra": "min 45.97ms, stddev 0.55ms"
          },
          {
            "name": "small/asset_search",
            "value": 89.13,
            "unit": "ms",
            "extra": "min 88.98ms, stddev 0.84ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.91,
            "unit": "ms",
            "extra": "min 42.84ms, stddev 0.45ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.04,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.53ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 138.98,
            "unit": "ms",
            "extra": "min 138.01ms, stddev 2.34ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1799.7,
            "unit": "ms",
            "extra": "min 1796.33ms, stddev 91.95ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1672.98,
            "unit": "ms",
            "extra": "min 1653.33ms, stddev 33.15ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1126.97,
            "unit": "ms",
            "extra": "min 1120.89ms, stddev 5.59ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1128,
            "unit": "ms",
            "extra": "min 1120.0ms, stddev 4.74ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1240.26,
            "unit": "ms",
            "extra": "min 1240.02ms, stddev 2.12ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1113.05,
            "unit": "ms",
            "extra": "min 1112.99ms, stddev 4.34ms"
          },
          {
            "name": "whale/asset_search",
            "value": 89.87,
            "unit": "ms",
            "extra": "min 87.96ms, stddev 0.89ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.91,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.04ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.02,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.45ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2112.02,
            "unit": "ms",
            "extra": "min 2105.99ms, stddev 5.94ms"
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
        "date": 1781507126006,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1758.86,
            "unit": "ms",
            "extra": "min 1748.0ms, stddev 820.0ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1594.61,
            "unit": "ms",
            "extra": "min 1589.65ms, stddev 285.86ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.99,
            "unit": "ms",
            "extra": "min 45.97ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 88,
            "unit": "ms",
            "extra": "min 87.98ms, stddev 0.01ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.87,
            "unit": "ms",
            "extra": "min 42.85ms, stddev 0.02ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.03ms, stddev 0.42ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 128.93,
            "unit": "ms",
            "extra": "min 127.99ms, stddev 0.81ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1748.05,
            "unit": "ms",
            "extra": "min 1747.52ms, stddev 27.91ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1678.32,
            "unit": "ms",
            "extra": "min 1671.1ms, stddev 8.1ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1202.01,
            "unit": "ms",
            "extra": "min 1194.03ms, stddev 4.1ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1199.99,
            "unit": "ms",
            "extra": "min 1191.71ms, stddev 3.82ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1320.03,
            "unit": "ms",
            "extra": "min 1318.1ms, stddev 1.38ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1188,
            "unit": "ms",
            "extra": "min 1182.97ms, stddev 2.41ms"
          },
          {
            "name": "whale/asset_search",
            "value": 86.99,
            "unit": "ms",
            "extra": "min 86.97ms, stddev 0.45ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.93,
            "unit": "ms",
            "extra": "min 42.9ms, stddev 0.02ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.03ms, stddev 0.42ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2270.05,
            "unit": "ms",
            "extra": "min 2266.99ms, stddev 3.21ms"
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
        "date": 1781593894761,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1853.94,
            "unit": "ms",
            "extra": "min 1801.61ms, stddev 655.57ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1630.48,
            "unit": "ms",
            "extra": "min 1617.94ms, stddev 283.69ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.96,
            "unit": "ms",
            "extra": "min 46.11ms, stddev 0.61ms"
          },
          {
            "name": "small/asset_search",
            "value": 89.87,
            "unit": "ms",
            "extra": "min 88.96ms, stddev 0.53ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 42.84ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.12ms, stddev 0.37ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 152.98,
            "unit": "ms",
            "extra": "min 150.99ms, stddev 1.29ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 113.94,
            "unit": "ms",
            "extra": "min 111.94ms, stddev 1.09ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1854.08,
            "unit": "ms",
            "extra": "min 1791.06ms, stddev 41.33ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1695.93,
            "unit": "ms",
            "extra": "min 1669.83ms, stddev 14.35ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1135.03,
            "unit": "ms",
            "extra": "min 1128.99ms, stddev 2.88ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1135.92,
            "unit": "ms",
            "extra": "min 1129.0ms, stddev 3.45ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1253.02,
            "unit": "ms",
            "extra": "min 1243.16ms, stddev 4.74ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1120.91,
            "unit": "ms",
            "extra": "min 1115.99ms, stddev 3.27ms"
          },
          {
            "name": "whale/asset_search",
            "value": 89.91,
            "unit": "ms",
            "extra": "min 88.8ms, stddev 0.5ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 0.02ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.97ms, stddev 0.01ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2195.98,
            "unit": "ms",
            "extra": "min 2194.04ms, stddev 3.98ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2729.98,
            "unit": "ms",
            "extra": "min 2689.89ms, stddev 19.07ms"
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
        "date": 1781678843864,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1748.44,
            "unit": "ms",
            "extra": "min 1746.29ms, stddev 654.62ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1648.61,
            "unit": "ms",
            "extra": "min 1593.62ms, stddev 273.52ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.94,
            "unit": "ms",
            "extra": "min 45.97ms, stddev 0.44ms"
          },
          {
            "name": "small/asset_search",
            "value": 87,
            "unit": "ms",
            "extra": "min 86.93ms, stddev 0.56ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.09,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.52ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 139.92,
            "unit": "ms",
            "extra": "min 136.99ms, stddev 1.96ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 104.97,
            "unit": "ms",
            "extra": "min 104.01ms, stddev 0.43ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1709.43,
            "unit": "ms",
            "extra": "min 1694.11ms, stddev 20.72ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1657.93,
            "unit": "ms",
            "extra": "min 1643.63ms, stddev 8.2ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1196.98,
            "unit": "ms",
            "extra": "min 1187.01ms, stddev 4.84ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1193.98,
            "unit": "ms",
            "extra": "min 1185.69ms, stddev 4.71ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1311.08,
            "unit": "ms",
            "extra": "min 1308.96ms, stddev 5.52ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1183.98,
            "unit": "ms",
            "extra": "min 1177.98ms, stddev 2.94ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87,
            "unit": "ms",
            "extra": "min 86.96ms, stddev 0.51ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.9ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.46ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2306,
            "unit": "ms",
            "extra": "min 2299.0ms, stddev 9.75ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2807,
            "unit": "ms",
            "extra": "min 2792.99ms, stddev 17.19ms"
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
        "date": 1781764265688,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1749.06,
            "unit": "ms",
            "extra": "min 1697.57ms, stddev 666.72ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1622.36,
            "unit": "ms",
            "extra": "min 1607.55ms, stddev 280.68ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.99,
            "unit": "ms",
            "extra": "min 46.96ms, stddev 0.02ms"
          },
          {
            "name": "small/asset_search",
            "value": 87.97,
            "unit": "ms",
            "extra": "min 87.03ms, stddev 0.64ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 0.01ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.96ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 138.95,
            "unit": "ms",
            "extra": "min 138.03ms, stddev 1.51ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 106,
            "unit": "ms",
            "extra": "min 103.98ms, stddev 1.5ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1748.13,
            "unit": "ms",
            "extra": "min 1693.67ms, stddev 24.37ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1677.42,
            "unit": "ms",
            "extra": "min 1653.5ms, stddev 18.43ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1195.01,
            "unit": "ms",
            "extra": "min 1189.03ms, stddev 3.35ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1196.99,
            "unit": "ms",
            "extra": "min 1193.02ms, stddev 2.78ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1313.07,
            "unit": "ms",
            "extra": "min 1307.96ms, stddev 4.08ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1181.09,
            "unit": "ms",
            "extra": "min 1180.04ms, stddev 2.78ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87,
            "unit": "ms",
            "extra": "min 86.97ms, stddev 0.51ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.43ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2306.92,
            "unit": "ms",
            "extra": "min 2301.0ms, stddev 18.3ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2813.94,
            "unit": "ms",
            "extra": "min 2790.95ms, stddev 22.12ms"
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
        "date": 1781851930075,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1748.01,
            "unit": "ms",
            "extra": "min 1712.12ms, stddev 699.29ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1601.41,
            "unit": "ms",
            "extra": "min 1588.89ms, stddev 300.99ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.94,
            "unit": "ms",
            "extra": "min 46.93ms, stddev 0.01ms"
          },
          {
            "name": "small/asset_search",
            "value": 88,
            "unit": "ms",
            "extra": "min 87.98ms, stddev 0.5ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.55ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 139.08,
            "unit": "ms",
            "extra": "min 138.97ms, stddev 1.77ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 105.96,
            "unit": "ms",
            "extra": "min 104.99ms, stddev 1.16ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1748.69,
            "unit": "ms",
            "extra": "min 1747.4ms, stddev 32.72ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1683.19,
            "unit": "ms",
            "extra": "min 1651.92ms, stddev 23.32ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1201.01,
            "unit": "ms",
            "extra": "min 1199.01ms, stddev 4.02ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1199.99,
            "unit": "ms",
            "extra": "min 1199.69ms, stddev 1.7ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1317.11,
            "unit": "ms",
            "extra": "min 1309.01ms, stddev 5.7ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1192.09,
            "unit": "ms",
            "extra": "min 1186.01ms, stddev 5.06ms"
          },
          {
            "name": "whale/asset_search",
            "value": 89.8,
            "unit": "ms",
            "extra": "min 87.96ms, stddev 1.05ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.05ms, stddev 0.41ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2492.03,
            "unit": "ms",
            "extra": "min 2485.99ms, stddev 7.1ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2827,
            "unit": "ms",
            "extra": "min 2813.96ms, stddev 22.5ms"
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
        "date": 1781935556335,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1757.59,
            "unit": "ms",
            "extra": "min 1745.88ms, stddev 634.67ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1589.73,
            "unit": "ms",
            "extra": "min 1569.79ms, stddev 275.31ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.92,
            "unit": "ms",
            "extra": "min 45.94ms, stddev 0.44ms"
          },
          {
            "name": "small/asset_search",
            "value": 89.03,
            "unit": "ms",
            "extra": "min 87.99ms, stddev 0.75ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.91,
            "unit": "ms",
            "extra": "min 42.88ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.45ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 149,
            "unit": "ms",
            "extra": "min 147.02ms, stddev 1.84ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 112.09,
            "unit": "ms",
            "extra": "min 110.96ms, stddev 1.28ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1747.07,
            "unit": "ms",
            "extra": "min 1745.26ms, stddev 1.29ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1653.67,
            "unit": "ms",
            "extra": "min 1640.58ms, stddev 13.62ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1127.04,
            "unit": "ms",
            "extra": "min 1118.96ms, stddev 5.82ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1122.7,
            "unit": "ms",
            "extra": "min 1121.69ms, stddev 1.18ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1236.96,
            "unit": "ms",
            "extra": "min 1234.14ms, stddev 4.71ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1108.98,
            "unit": "ms",
            "extra": "min 1103.97ms, stddev 3.17ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85.99,
            "unit": "ms",
            "extra": "min 85.96ms, stddev 0.91ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.93,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.02ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.01ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2321.97,
            "unit": "ms",
            "extra": "min 2306.96ms, stddev 13.07ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2672.95,
            "unit": "ms",
            "extra": "min 2655.02ms, stddev 11.05ms"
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
        "date": 1782023888046,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1747.09,
            "unit": "ms",
            "extra": "min 1744.89ms, stddev 678.68ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1606.45,
            "unit": "ms",
            "extra": "min 1577.03ms, stddev 287.02ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.97,
            "unit": "ms",
            "extra": "min 45.93ms, stddev 0.53ms"
          },
          {
            "name": "small/asset_search",
            "value": 87,
            "unit": "ms",
            "extra": "min 86.02ms, stddev 1.14ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 42.84ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 147.14,
            "unit": "ms",
            "extra": "min 145.97ms, stddev 1.13ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 111.03,
            "unit": "ms",
            "extra": "min 110.01ms, stddev 0.85ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1800.81,
            "unit": "ms",
            "extra": "min 1747.7ms, stddev 46.14ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1659.36,
            "unit": "ms",
            "extra": "min 1643.69ms, stddev 20.77ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1123.95,
            "unit": "ms",
            "extra": "min 1118.93ms, stddev 7.87ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1124.98,
            "unit": "ms",
            "extra": "min 1116.99ms, stddev 3.85ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1239.91,
            "unit": "ms",
            "extra": "min 1233.03ms, stddev 5.53ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1110.14,
            "unit": "ms",
            "extra": "min 1105.09ms, stddev 2.93ms"
          },
          {
            "name": "whale/asset_search",
            "value": 86.98,
            "unit": "ms",
            "extra": "min 86.0ms, stddev 1.29ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.53ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.43ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2313.07,
            "unit": "ms",
            "extra": "min 2304.0ms, stddev 9.93ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2673.08,
            "unit": "ms",
            "extra": "min 2650.02ms, stddev 13.73ms"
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
        "date": 1782112205204,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1804.47,
            "unit": "ms",
            "extra": "min 1801.98ms, stddev 698.19ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1639.04,
            "unit": "ms",
            "extra": "min 1628.64ms, stddev 268.45ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.98,
            "unit": "ms",
            "extra": "min 46.93ms, stddev 0.41ms"
          },
          {
            "name": "small/asset_search",
            "value": 89.96,
            "unit": "ms",
            "extra": "min 88.98ms, stddev 0.44ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.99,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 151,
            "unit": "ms",
            "extra": "min 150.03ms, stddev 2.39ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 112.99,
            "unit": "ms",
            "extra": "min 111.98ms, stddev 1.13ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1802.59,
            "unit": "ms",
            "extra": "min 1801.65ms, stddev 24.62ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1683.92,
            "unit": "ms",
            "extra": "min 1682.97ms, stddev 1.83ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1134.04,
            "unit": "ms",
            "extra": "min 1128.96ms, stddev 3.57ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1132.99,
            "unit": "ms",
            "extra": "min 1128.04ms, stddev 2.57ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1252.17,
            "unit": "ms",
            "extra": "min 1250.95ms, stddev 0.73ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1122.04,
            "unit": "ms",
            "extra": "min 1118.15ms, stddev 2.71ms"
          },
          {
            "name": "whale/asset_search",
            "value": 89.01,
            "unit": "ms",
            "extra": "min 88.78ms, stddev 0.84ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 43,
            "unit": "ms",
            "extra": "min 42.95ms, stddev 0.51ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2346.96,
            "unit": "ms",
            "extra": "min 2333.96ms, stddev 9.86ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2703.98,
            "unit": "ms",
            "extra": "min 2702.03ms, stddev 2.76ms"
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
        "date": 1782194044472,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1543.17,
            "unit": "ms",
            "extra": "min 1491.44ms, stddev 597.67ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1445.8,
            "unit": "ms",
            "extra": "min 1438.65ms, stddev 232.67ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.96,
            "unit": "ms",
            "extra": "min 46.77ms, stddev 0.43ms"
          },
          {
            "name": "small/asset_search",
            "value": 84.97,
            "unit": "ms",
            "extra": "min 84.71ms, stddev 0.18ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 42.93ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.88,
            "unit": "ms",
            "extra": "min 42.87ms, stddev 0.05ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 140.86,
            "unit": "ms",
            "extra": "min 138.32ms, stddev 1.87ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 102.97,
            "unit": "ms",
            "extra": "min 101.88ms, stddev 0.84ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1543.33,
            "unit": "ms",
            "extra": "min 1542.63ms, stddev 28.25ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1520.2,
            "unit": "ms",
            "extra": "min 1509.37ms, stddev 10.67ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1128.85,
            "unit": "ms",
            "extra": "min 1124.3ms, stddev 2.61ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1126.97,
            "unit": "ms",
            "extra": "min 1124.91ms, stddev 4.47ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1243.16,
            "unit": "ms",
            "extra": "min 1238.02ms, stddev 4.85ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1119.04,
            "unit": "ms",
            "extra": "min 1113.0ms, stddev 4.8ms"
          },
          {
            "name": "whale/asset_search",
            "value": 84.95,
            "unit": "ms",
            "extra": "min 84.76ms, stddev 0.17ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.4ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.04ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2367.95,
            "unit": "ms",
            "extra": "min 2357.94ms, stddev 6.47ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2693.13,
            "unit": "ms",
            "extra": "min 2680.19ms, stddev 10.66ms"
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
        "date": 1782280236936,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1905.69,
            "unit": "ms",
            "extra": "min 1799.5ms, stddev 720.62ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1688.94,
            "unit": "ms",
            "extra": "min 1593.31ms, stddev 324.63ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.95,
            "unit": "ms",
            "extra": "min 45.92ms, stddev 0.82ms"
          },
          {
            "name": "small/asset_search",
            "value": 91.02,
            "unit": "ms",
            "extra": "min 86.96ms, stddev 2.52ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.86ms, stddev 0.45ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.54ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 155.01,
            "unit": "ms",
            "extra": "min 148.01ms, stddev 4.0ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 116.98,
            "unit": "ms",
            "extra": "min 112.01ms, stddev 2.94ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1795.11,
            "unit": "ms",
            "extra": "min 1745.96ms, stddev 65.45ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1677.32,
            "unit": "ms",
            "extra": "min 1657.58ms, stddev 23.95ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1130.01,
            "unit": "ms",
            "extra": "min 1120.02ms, stddev 16.14ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1130.02,
            "unit": "ms",
            "extra": "min 1118.52ms, stddev 13.27ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1239.83,
            "unit": "ms",
            "extra": "min 1235.13ms, stddev 16.24ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1113.1,
            "unit": "ms",
            "extra": "min 1105.01ms, stddev 15.34ms"
          },
          {
            "name": "whale/asset_search",
            "value": 88.85,
            "unit": "ms",
            "extra": "min 87.05ms, stddev 0.83ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.9ms, stddev 0.02ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.94ms, stddev 0.03ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2327.01,
            "unit": "ms",
            "extra": "min 2319.02ms, stddev 45.22ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2748.87,
            "unit": "ms",
            "extra": "min 2673.99ms, stddev 33.86ms"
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
        "date": 1782288152638,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1854.35,
            "unit": "ms",
            "extra": "min 1798.38ms, stddev 650.61ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1650.05,
            "unit": "ms",
            "extra": "min 1602.7ms, stddev 286.38ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.96,
            "unit": "ms",
            "extra": "min 46.95ms, stddev 0.42ms"
          },
          {
            "name": "small/asset_search",
            "value": 90.02,
            "unit": "ms",
            "extra": "min 89.92ms, stddev 0.54ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 42.95ms, stddev 0.01ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.11ms, stddev 0.38ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 150.96,
            "unit": "ms",
            "extra": "min 148.96ms, stddev 2.43ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 112.01,
            "unit": "ms",
            "extra": "min 110.03ms, stddev 1.94ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1799.65,
            "unit": "ms",
            "extra": "min 1747.55ms, stddev 28.71ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1669.88,
            "unit": "ms",
            "extra": "min 1658.5ms, stddev 9.4ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1126.89,
            "unit": "ms",
            "extra": "min 1119.88ms, stddev 4.63ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1126.01,
            "unit": "ms",
            "extra": "min 1122.02ms, stddev 2.57ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1243.98,
            "unit": "ms",
            "extra": "min 1238.05ms, stddev 3.06ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1111.04,
            "unit": "ms",
            "extra": "min 1108.02ms, stddev 2.53ms"
          },
          {
            "name": "whale/asset_search",
            "value": 89.81,
            "unit": "ms",
            "extra": "min 88.12ms, stddev 0.96ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.91,
            "unit": "ms",
            "extra": "min 42.91ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.02,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.55ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2337.95,
            "unit": "ms",
            "extra": "min 2328.95ms, stddev 4.75ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 2686.05,
            "unit": "ms",
            "extra": "min 2670.97ms, stddev 9.12ms"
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
        "date": 1785214444224,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1746.1,
            "unit": "ms",
            "extra": "min 1691.99ms, stddev 624.14ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1329.3,
            "unit": "ms",
            "extra": "min 1321.57ms, stddev 262.63ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.95,
            "unit": "ms",
            "extra": "min 45.85ms, stddev 0.05ms"
          },
          {
            "name": "small/asset_search",
            "value": 84,
            "unit": "ms",
            "extra": "min 83.92ms, stddev 0.83ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.93ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 133,
            "unit": "ms",
            "extra": "min 132.96ms, stddev 1.1ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 105.99,
            "unit": "ms",
            "extra": "min 105.95ms, stddev 0.9ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1730.36,
            "unit": "ms",
            "extra": "min 1691.26ms, stddev 29.81ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1403.6,
            "unit": "ms",
            "extra": "min 1387.73ms, stddev 10.14ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1121,
            "unit": "ms",
            "extra": "min 1114.03ms, stddev 4.87ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1121.02,
            "unit": "ms",
            "extra": "min 1114.67ms, stddev 3.19ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1238.14,
            "unit": "ms",
            "extra": "min 1233.02ms, stddev 4.26ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1107.15,
            "unit": "ms",
            "extra": "min 1105.05ms, stddev 2.2ms"
          },
          {
            "name": "whale/asset_search",
            "value": 84.99,
            "unit": "ms",
            "extra": "min 83.96ms, stddev 0.56ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.51ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2247.03,
            "unit": "ms",
            "extra": "min 2244.08ms, stddev 5.62ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1788.04,
            "unit": "ms",
            "extra": "min 1780.05ms, stddev 7.27ms"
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
        "date": 1785301127829,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1856.57,
            "unit": "ms",
            "extra": "min 1802.62ms, stddev 630.99ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1365.84,
            "unit": "ms",
            "extra": "min 1357.72ms, stddev 272.92ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.03,
            "unit": "ms",
            "extra": "min 45.94ms, stddev 0.52ms"
          },
          {
            "name": "small/asset_search",
            "value": 86.01,
            "unit": "ms",
            "extra": "min 86.01ms, stddev 0.79ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.89,
            "unit": "ms",
            "extra": "min 42.79ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.04,
            "unit": "ms",
            "extra": "min 42.0ms, stddev 0.41ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 138.01,
            "unit": "ms",
            "extra": "min 137.0ms, stddev 3.03ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 109.96,
            "unit": "ms",
            "extra": "min 109.0ms, stddev 1.28ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1857.19,
            "unit": "ms",
            "extra": "min 1791.48ms, stddev 51.98ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1461.48,
            "unit": "ms",
            "extra": "min 1431.42ms, stddev 19.27ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1142.02,
            "unit": "ms",
            "extra": "min 1134.84ms, stddev 6.89ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1142,
            "unit": "ms",
            "extra": "min 1134.96ms, stddev 5.24ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1261.13,
            "unit": "ms",
            "extra": "min 1250.98ms, stddev 5.3ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1128.99,
            "unit": "ms",
            "extra": "min 1121.03ms, stddev 4.68ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.8,
            "unit": "ms",
            "extra": "min 86.96ms, stddev 0.84ms"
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
            "extra": "min 42.0ms, stddev 0.52ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2308.09,
            "unit": "ms",
            "extra": "min 2292.98ms, stddev 11.39ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1824.9,
            "unit": "ms",
            "extra": "min 1816.97ms, stddev 14.03ms"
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
        "date": 1785386771658,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1799.37,
            "unit": "ms",
            "extra": "min 1798.73ms, stddev 659.62ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1397.72,
            "unit": "ms",
            "extra": "min 1354.5ms, stddev 282.5ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.95,
            "unit": "ms",
            "extra": "min 45.92ms, stddev 0.47ms"
          },
          {
            "name": "small/asset_search",
            "value": 85.97,
            "unit": "ms",
            "extra": "min 84.99ms, stddev 1.66ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.9ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.55ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 137,
            "unit": "ms",
            "extra": "min 134.99ms, stddev 2.81ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 110.03,
            "unit": "ms",
            "extra": "min 108.0ms, stddev 1.9ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1801.14,
            "unit": "ms",
            "extra": "min 1742.89ms, stddev 46.72ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1415.31,
            "unit": "ms",
            "extra": "min 1404.16ms, stddev 17.38ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1123.22,
            "unit": "ms",
            "extra": "min 1122.31ms, stddev 6.28ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1127.04,
            "unit": "ms",
            "extra": "min 1119.0ms, stddev 4.83ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1254.91,
            "unit": "ms",
            "extra": "min 1244.05ms, stddev 6.35ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1121.02,
            "unit": "ms",
            "extra": "min 1113.0ms, stddev 8.93ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85.92,
            "unit": "ms",
            "extra": "min 84.0ms, stddev 1.14ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.54ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.44ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2280,
            "unit": "ms",
            "extra": "min 2263.0ms, stddev 16.94ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1799.99,
            "unit": "ms",
            "extra": "min 1789.95ms, stddev 20.08ms"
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
        "date": 1785474738173,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1746.27,
            "unit": "ms",
            "extra": "min 1693.37ms, stddev 676.45ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1345.66,
            "unit": "ms",
            "extra": "min 1342.91ms, stddev 281.22ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.94,
            "unit": "ms",
            "extra": "min 45.91ms, stddev 0.44ms"
          },
          {
            "name": "small/asset_search",
            "value": 85,
            "unit": "ms",
            "extra": "min 84.97ms, stddev 1.11ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.91ms, stddev 0.45ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.42ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 128.99,
            "unit": "ms",
            "extra": "min 126.96ms, stddev 2.27ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 102.98,
            "unit": "ms",
            "extra": "min 101.95ms, stddev 1.32ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1693.78,
            "unit": "ms",
            "extra": "min 1693.0ms, stddev 48.57ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1415.64,
            "unit": "ms",
            "extra": "min 1404.44ms, stddev 26.85ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1200.02,
            "unit": "ms",
            "extra": "min 1196.01ms, stddev 3.89ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1198.99,
            "unit": "ms",
            "extra": "min 1193.99ms, stddev 6.25ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1319.93,
            "unit": "ms",
            "extra": "min 1316.0ms, stddev 13.2ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1188.94,
            "unit": "ms",
            "extra": "min 1184.07ms, stddev 5.04ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85,
            "unit": "ms",
            "extra": "min 83.99ms, stddev 1.06ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 0.43ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.41ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2430.93,
            "unit": "ms",
            "extra": "min 2420.02ms, stddev 10.95ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1889.93,
            "unit": "ms",
            "extra": "min 1883.98ms, stddev 15.51ms"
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
        "date": 1785560588121,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1431.73,
            "unit": "ms",
            "extra": "min 1381.02ms, stddev 545.07ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1063.33,
            "unit": "ms",
            "extra": "min 1054.23ms, stddev 285.71ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 44.94,
            "unit": "ms",
            "extra": "min 44.92ms, stddev 0.02ms"
          },
          {
            "name": "small/asset_search",
            "value": 75.89,
            "unit": "ms",
            "extra": "min 74.99ms, stddev 0.65ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.01,
            "unit": "ms",
            "extra": "min 42.0ms, stddev 0.01ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 108.98,
            "unit": "ms",
            "extra": "min 107.98ms, stddev 101.67ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 89.97,
            "unit": "ms",
            "extra": "min 88.7ms, stddev 0.91ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1380.09,
            "unit": "ms",
            "extra": "min 1329.67ms, stddev 78.61ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1131.08,
            "unit": "ms",
            "extra": "min 1106.63ms, stddev 27.69ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 952.25,
            "unit": "ms",
            "extra": "min 948.03ms, stddev 2.96ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 951,
            "unit": "ms",
            "extra": "min 947.78ms, stddev 3.08ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1040.97,
            "unit": "ms",
            "extra": "min 1038.98ms, stddev 2.48ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 940.01,
            "unit": "ms",
            "extra": "min 937.01ms, stddev 2.39ms"
          },
          {
            "name": "whale/asset_search",
            "value": 75.02,
            "unit": "ms",
            "extra": "min 74.97ms, stddev 0.55ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.43ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1902.05,
            "unit": "ms",
            "extra": "min 1900.03ms, stddev 2.91ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1534.02,
            "unit": "ms",
            "extra": "min 1518.98ms, stddev 85.99ms"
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
        "date": 1785647148817,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1906.65,
            "unit": "ms",
            "extra": "min 1854.91ms, stddev 694.41ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1418.86,
            "unit": "ms",
            "extra": "min 1410.98ms, stddev 270.74ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.96,
            "unit": "ms",
            "extra": "min 46.93ms, stddev 0.06ms"
          },
          {
            "name": "small/asset_search",
            "value": 88.81,
            "unit": "ms",
            "extra": "min 87.78ms, stddev 0.51ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.83ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 141.08,
            "unit": "ms",
            "extra": "min 139.04ms, stddev 2.05ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 112.95,
            "unit": "ms",
            "extra": "min 110.01ms, stddev 2.06ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1906.95,
            "unit": "ms",
            "extra": "min 1855.28ms, stddev 43.65ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1476.3,
            "unit": "ms",
            "extra": "min 1465.37ms, stddev 11.15ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1144.97,
            "unit": "ms",
            "extra": "min 1141.02ms, stddev 1.99ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1146.05,
            "unit": "ms",
            "extra": "min 1144.04ms, stddev 1.58ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1266.16,
            "unit": "ms",
            "extra": "min 1256.04ms, stddev 5.85ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1132.05,
            "unit": "ms",
            "extra": "min 1125.94ms, stddev 4.67ms"
          },
          {
            "name": "whale/asset_search",
            "value": 88.02,
            "unit": "ms",
            "extra": "min 87.84ms, stddev 1.74ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.93ms, stddev 0.52ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.95ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2311.1,
            "unit": "ms",
            "extra": "min 2296.06ms, stddev 12.2ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1850.98,
            "unit": "ms",
            "extra": "min 1843.99ms, stddev 9.57ms"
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
        "date": 1785734003310,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 970.49,
            "unit": "ms",
            "extra": "min 968.62ms, stddev 718.9ms"
          },
          {
            "name": "small/user_unlock",
            "value": 947.82,
            "unit": "ms",
            "extra": "min 735.08ms, stddev 188.73ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 43.92,
            "unit": "ms",
            "extra": "min 43.85ms, stddev 0.09ms"
          },
          {
            "name": "small/asset_search",
            "value": 64.93,
            "unit": "ms",
            "extra": "min 63.98ms, stddev 0.44ms"
          },
          {
            "name": "small/manual_balances",
            "value": 41.94,
            "unit": "ms",
            "extra": "min 41.87ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 40.99,
            "unit": "ms",
            "extra": "min 40.97ms, stddev 0.43ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 91.94,
            "unit": "ms",
            "extra": "min 86.98ms, stddev 2.51ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 73.03,
            "unit": "ms",
            "extra": "min 71.99ms, stddev 11.24ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 969.02,
            "unit": "ms",
            "extra": "min 917.94ms, stddev 119.21ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 816.81,
            "unit": "ms",
            "extra": "min 762.48ms, stddev 142.72ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 638.99,
            "unit": "ms",
            "extra": "min 635.98ms, stddev 1.66ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 636.92,
            "unit": "ms",
            "extra": "min 633.93ms, stddev 2.92ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 700,
            "unit": "ms",
            "extra": "min 698.0ms, stddev 1.77ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 632.99,
            "unit": "ms",
            "extra": "min 629.05ms, stddev 3.02ms"
          },
          {
            "name": "whale/asset_search",
            "value": 64,
            "unit": "ms",
            "extra": "min 62.99ms, stddev 0.45ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 41.95,
            "unit": "ms",
            "extra": "min 41.92ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41,
            "unit": "ms",
            "extra": "min 40.98ms, stddev 0.44ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1260,
            "unit": "ms",
            "extra": "min 1252.08ms, stddev 7.28ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1023,
            "unit": "ms",
            "extra": "min 1004.94ms, stddev 11.12ms"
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
        "date": 1785819204247,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1852.68,
            "unit": "ms",
            "extra": "min 1802.58ms, stddev 661.8ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1464.77,
            "unit": "ms",
            "extra": "min 1362.88ms, stddev 283.35ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.01,
            "unit": "ms",
            "extra": "min 45.94ms, stddev 0.92ms"
          },
          {
            "name": "small/asset_search",
            "value": 86.05,
            "unit": "ms",
            "extra": "min 84.99ms, stddev 3.1ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.89,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.45ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.43ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 138.98,
            "unit": "ms",
            "extra": "min 136.95ms, stddev 5.27ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 111.07,
            "unit": "ms",
            "extra": "min 109.99ms, stddev 1.92ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1854.68,
            "unit": "ms",
            "extra": "min 1801.51ms, stddev 111.21ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1450.42,
            "unit": "ms",
            "extra": "min 1422.95ms, stddev 42.03ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1143.41,
            "unit": "ms",
            "extra": "min 1138.04ms, stddev 3.54ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1140.67,
            "unit": "ms",
            "extra": "min 1132.03ms, stddev 4.93ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1254.12,
            "unit": "ms",
            "extra": "min 1248.0ms, stddev 11.74ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1124.15,
            "unit": "ms",
            "extra": "min 1122.9ms, stddev 3.81ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.86,
            "unit": "ms",
            "extra": "min 86.02ms, stddev 1.85ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.03,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.52ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2290.03,
            "unit": "ms",
            "extra": "min 2277.05ms, stddev 8.4ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1819,
            "unit": "ms",
            "extra": "min 1808.03ms, stddev 6.82ms"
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
        "date": 1785905618591,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1381.14,
            "unit": "ms",
            "extra": "min 1330.15ms, stddev 559.66ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1070.84,
            "unit": "ms",
            "extra": "min 1062.94ms, stddev 216.08ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 44.95,
            "unit": "ms",
            "extra": "min 44.88ms, stddev 0.48ms"
          },
          {
            "name": "small/asset_search",
            "value": 75.89,
            "unit": "ms",
            "extra": "min 74.97ms, stddev 1.06ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.01,
            "unit": "ms",
            "extra": "min 41.93ms, stddev 0.42ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 108.99,
            "unit": "ms",
            "extra": "min 108.01ms, stddev 48.39ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 89.01,
            "unit": "ms",
            "extra": "min 88.98ms, stddev 37.36ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1382.3,
            "unit": "ms",
            "extra": "min 1328.74ms, stddev 43.99ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1151.12,
            "unit": "ms",
            "extra": "min 1117.57ms, stddev 41.29ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 953.89,
            "unit": "ms",
            "extra": "min 947.05ms, stddev 4.88ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 951.71,
            "unit": "ms",
            "extra": "min 948.93ms, stddev 3.34ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1041,
            "unit": "ms",
            "extra": "min 1035.0ms, stddev 4.37ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 942.01,
            "unit": "ms",
            "extra": "min 933.07ms, stddev 6.01ms"
          },
          {
            "name": "whale/asset_search",
            "value": 76.83,
            "unit": "ms",
            "extra": "min 74.98ms, stddev 1.07ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.87,
            "unit": "ms",
            "extra": "min 42.04ms, stddev 0.47ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.44ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1922.01,
            "unit": "ms",
            "extra": "min 1912.99ms, stddev 11.67ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1572.95,
            "unit": "ms",
            "extra": "min 1537.02ms, stddev 48.16ms"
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
        "date": 1785992083847,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1490.49,
            "unit": "ms",
            "extra": "min 1489.35ms, stddev 525.63ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1187.06,
            "unit": "ms",
            "extra": "min 1179.85ms, stddev 228.91ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46,
            "unit": "ms",
            "extra": "min 45.71ms, stddev 0.15ms"
          },
          {
            "name": "small/asset_search",
            "value": 81.05,
            "unit": "ms",
            "extra": "min 80.97ms, stddev 0.64ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 42.72ms, stddev 0.16ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.43ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.01,
            "unit": "ms",
            "extra": "min 123.05ms, stddev 30.56ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 98.06,
            "unit": "ms",
            "extra": "min 96.99ms, stddev 1.26ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1488.71,
            "unit": "ms",
            "extra": "min 1436.57ms, stddev 22.83ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1253.05,
            "unit": "ms",
            "extra": "min 1249.16ms, stddev 6.67ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1118.65,
            "unit": "ms",
            "extra": "min 1110.13ms, stddev 3.81ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1119.62,
            "unit": "ms",
            "extra": "min 1110.09ms, stddev 4.58ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1233.06,
            "unit": "ms",
            "extra": "min 1227.05ms, stddev 3.35ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1111.09,
            "unit": "ms",
            "extra": "min 1104.15ms, stddev 3.57ms"
          },
          {
            "name": "whale/asset_search",
            "value": 81.75,
            "unit": "ms",
            "extra": "min 81.06ms, stddev 0.43ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.84,
            "unit": "ms",
            "extra": "min 42.8ms, stddev 0.04ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.94ms, stddev 0.33ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2280,
            "unit": "ms",
            "extra": "min 2275.11ms, stddev 10.84ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1760.83,
            "unit": "ms",
            "extra": "min 1749.01ms, stddev 6.62ms"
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
        "date": 1786076462794,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1433.21,
            "unit": "ms",
            "extra": "min 1431.66ms, stddev 590.87ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1161.6,
            "unit": "ms",
            "extra": "min 1154.93ms, stddev 228.85ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.87,
            "unit": "ms",
            "extra": "min 45.84ms, stddev 0.03ms"
          },
          {
            "name": "small/asset_search",
            "value": 80.95,
            "unit": "ms",
            "extra": "min 79.81ms, stddev 1.13ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.93,
            "unit": "ms",
            "extra": "min 42.73ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.96,
            "unit": "ms",
            "extra": "min 41.94ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 122.99,
            "unit": "ms",
            "extra": "min 122.01ms, stddev 20.11ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 96.88,
            "unit": "ms",
            "extra": "min 94.02ms, stddev 1.39ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1432.19,
            "unit": "ms",
            "extra": "min 1417.97ms, stddev 6.44ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1228.79,
            "unit": "ms",
            "extra": "min 1211.18ms, stddev 11.86ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1091.99,
            "unit": "ms",
            "extra": "min 1086.99ms, stddev 4.13ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1089.99,
            "unit": "ms",
            "extra": "min 1086.99ms, stddev 5.87ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1203.01,
            "unit": "ms",
            "extra": "min 1202.11ms, stddev 7.73ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1081,
            "unit": "ms",
            "extra": "min 1076.99ms, stddev 7.01ms"
          },
          {
            "name": "whale/asset_search",
            "value": 80.03,
            "unit": "ms",
            "extra": "min 79.94ms, stddev 0.5ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 42.83ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.94ms, stddev 0.03ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2211.18,
            "unit": "ms",
            "extra": "min 2202.05ms, stddev 13.94ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1749.88,
            "unit": "ms",
            "extra": "min 1745.19ms, stddev 10.36ms"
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
        "date": 1786159182697,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1855.75,
            "unit": "ms",
            "extra": "min 1855.23ms, stddev 670.15ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1414.67,
            "unit": "ms",
            "extra": "min 1389.44ms, stddev 274.66ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.99,
            "unit": "ms",
            "extra": "min 46.92ms, stddev 0.04ms"
          },
          {
            "name": "small/asset_search",
            "value": 88.03,
            "unit": "ms",
            "extra": "min 87.96ms, stddev 0.77ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.94,
            "unit": "ms",
            "extra": "min 42.91ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.95ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 141.91,
            "unit": "ms",
            "extra": "min 138.97ms, stddev 2.39ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 111.99,
            "unit": "ms",
            "extra": "min 111.01ms, stddev 1.52ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1857.5,
            "unit": "ms",
            "extra": "min 1849.01ms, stddev 57.87ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1481.99,
            "unit": "ms",
            "extra": "min 1430.46ms, stddev 37.38ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1144.97,
            "unit": "ms",
            "extra": "min 1136.93ms, stddev 7.52ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1148,
            "unit": "ms",
            "extra": "min 1137.76ms, stddev 6.13ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1267.01,
            "unit": "ms",
            "extra": "min 1251.2ms, stddev 9.72ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1136,
            "unit": "ms",
            "extra": "min 1112.02ms, stddev 11.2ms"
          },
          {
            "name": "whale/asset_search",
            "value": 89.02,
            "unit": "ms",
            "extra": "min 88.05ms, stddev 1.44ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 43.87,
            "unit": "ms",
            "extra": "min 42.96ms, stddev 0.51ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.93ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2329.03,
            "unit": "ms",
            "extra": "min 2282.99ms, stddev 20.89ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1851.96,
            "unit": "ms",
            "extra": "min 1813.98ms, stddev 21.48ms"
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
        "date": 1786246033954,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1856.92,
            "unit": "ms",
            "extra": "min 1855.28ms, stddev 667.14ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1370.61,
            "unit": "ms",
            "extra": "min 1365.51ms, stddev 281.78ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 47.03,
            "unit": "ms",
            "extra": "min 46.92ms, stddev 0.56ms"
          },
          {
            "name": "small/asset_search",
            "value": 87.94,
            "unit": "ms",
            "extra": "min 86.88ms, stddev 0.73ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.97ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 138.93,
            "unit": "ms",
            "extra": "min 137.97ms, stddev 1.28ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 111.98,
            "unit": "ms",
            "extra": "min 110.96ms, stddev 0.71ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1848.38,
            "unit": "ms",
            "extra": "min 1803.07ms, stddev 27.13ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1449.39,
            "unit": "ms",
            "extra": "min 1439.75ms, stddev 10.51ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1136.99,
            "unit": "ms",
            "extra": "min 1134.15ms, stddev 2.57ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1138.97,
            "unit": "ms",
            "extra": "min 1137.7ms, stddev 1.72ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1255.17,
            "unit": "ms",
            "extra": "min 1251.92ms, stddev 1.85ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1125.89,
            "unit": "ms",
            "extra": "min 1122.96ms, stddev 1.43ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.01,
            "unit": "ms",
            "extra": "min 86.91ms, stddev 0.57ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.9ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2308.06,
            "unit": "ms",
            "extra": "min 2299.02ms, stddev 7.28ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1828.96,
            "unit": "ms",
            "extra": "min 1824.98ms, stddev 2.62ms"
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
        "date": 1786333058233,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1798.97,
            "unit": "ms",
            "extra": "min 1748.35ms, stddev 663.37ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1349.14,
            "unit": "ms",
            "extra": "min 1340.2ms, stddev 276.72ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.95,
            "unit": "ms",
            "extra": "min 45.92ms, stddev 0.02ms"
          },
          {
            "name": "small/asset_search",
            "value": 85.01,
            "unit": "ms",
            "extra": "min 84.0ms, stddev 0.46ms"
          },
          {
            "name": "small/manual_balances",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.42ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.01ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 135.99,
            "unit": "ms",
            "extra": "min 134.98ms, stddev 0.7ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 109,
            "unit": "ms",
            "extra": "min 107.04ms, stddev 1.12ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1783.99,
            "unit": "ms",
            "extra": "min 1742.9ms, stddev 45.86ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1422.56,
            "unit": "ms",
            "extra": "min 1391.98ms, stddev 16.39ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1125.01,
            "unit": "ms",
            "extra": "min 1119.31ms, stddev 2.79ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1123.99,
            "unit": "ms",
            "extra": "min 1117.02ms, stddev 4.01ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1244.97,
            "unit": "ms",
            "extra": "min 1237.01ms, stddev 3.82ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1111.01,
            "unit": "ms",
            "extra": "min 1102.02ms, stddev 8.3ms"
          },
          {
            "name": "whale/asset_search",
            "value": 84.99,
            "unit": "ms",
            "extra": "min 83.97ms, stddev 1.59ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.02,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.42ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2274.04,
            "unit": "ms",
            "extra": "min 2248.1ms, stddev 13.74ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1801.99,
            "unit": "ms",
            "extra": "min 1775.0ms, stddev 17.97ms"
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
        "date": 1786419026366,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1801.94,
            "unit": "ms",
            "extra": "min 1749.71ms, stddev 661.09ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1372.38,
            "unit": "ms",
            "extra": "min 1341.29ms, stddev 265.62ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46,
            "unit": "ms",
            "extra": "min 45.92ms, stddev 0.52ms"
          },
          {
            "name": "small/asset_search",
            "value": 86,
            "unit": "ms",
            "extra": "min 84.97ms, stddev 0.66ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.82,
            "unit": "ms",
            "extra": "min 42.0ms, stddev 0.39ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.46ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 136.04,
            "unit": "ms",
            "extra": "min 135.98ms, stddev 0.87ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 109.04,
            "unit": "ms",
            "extra": "min 108.98ms, stddev 0.85ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1749.85,
            "unit": "ms",
            "extra": "min 1748.51ms, stddev 1.82ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1416.04,
            "unit": "ms",
            "extra": "min 1401.51ms, stddev 7.15ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1124.94,
            "unit": "ms",
            "extra": "min 1124.0ms, stddev 0.79ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1126.72,
            "unit": "ms",
            "extra": "min 1125.7ms, stddev 3.02ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1244.17,
            "unit": "ms",
            "extra": "min 1241.04ms, stddev 1.79ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1114,
            "unit": "ms",
            "extra": "min 1112.11ms, stddev 0.85ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85,
            "unit": "ms",
            "extra": "min 84.02ms, stddev 1.42ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.87,
            "unit": "ms",
            "extra": "min 42.05ms, stddev 0.38ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.09,
            "unit": "ms",
            "extra": "min 42.0ms, stddev 0.52ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2269.06,
            "unit": "ms",
            "extra": "min 2266.08ms, stddev 5.04ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1811.03,
            "unit": "ms",
            "extra": "min 1797.94ms, stddev 8.56ms"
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
        "date": 1786506550204,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1746.06,
            "unit": "ms",
            "extra": "min 1695.81ms, stddev 744.76ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1360.95,
            "unit": "ms",
            "extra": "min 1334.89ms, stddev 336.54ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.9,
            "unit": "ms",
            "extra": "min 45.92ms, stddev 0.53ms"
          },
          {
            "name": "small/asset_search",
            "value": 85.82,
            "unit": "ms",
            "extra": "min 85.0ms, stddev 0.49ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.91,
            "unit": "ms",
            "extra": "min 42.85ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.14,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.51ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.98,
            "unit": "ms",
            "extra": "min 126.99ms, stddev 0.69ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 103.01,
            "unit": "ms",
            "extra": "min 102.97ms, stddev 0.55ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1749.39,
            "unit": "ms",
            "extra": "min 1747.79ms, stddev 3.15ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1435.71,
            "unit": "ms",
            "extra": "min 1427.84ms, stddev 5.76ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1202.1,
            "unit": "ms",
            "extra": "min 1199.96ms, stddev 3.89ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1203.97,
            "unit": "ms",
            "extra": "min 1198.0ms, stddev 5.06ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1326.96,
            "unit": "ms",
            "extra": "min 1317.19ms, stddev 4.81ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1197.04,
            "unit": "ms",
            "extra": "min 1191.02ms, stddev 3.85ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85.99,
            "unit": "ms",
            "extra": "min 84.0ms, stddev 1.08ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.96,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.54ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2449.95,
            "unit": "ms",
            "extra": "min 2427.04ms, stddev 12.4ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1920.99,
            "unit": "ms",
            "extra": "min 1891.91ms, stddev 13.08ms"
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
        "date": 1786593107166,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1797.38,
            "unit": "ms",
            "extra": "min 1747.1ms, stddev 653.48ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1367.43,
            "unit": "ms",
            "extra": "min 1352.39ms, stddev 295.4ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.97,
            "unit": "ms",
            "extra": "min 45.94ms, stddev 0.53ms"
          },
          {
            "name": "small/asset_search",
            "value": 85.01,
            "unit": "ms",
            "extra": "min 84.97ms, stddev 0.42ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.88,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.5ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 136.96,
            "unit": "ms",
            "extra": "min 135.04ms, stddev 1.12ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 109.01,
            "unit": "ms",
            "extra": "min 108.97ms, stddev 0.56ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1754.5,
            "unit": "ms",
            "extra": "min 1746.36ms, stddev 27.93ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1411.11,
            "unit": "ms",
            "extra": "min 1401.44ms, stddev 4.57ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1126.95,
            "unit": "ms",
            "extra": "min 1122.02ms, stddev 2.39ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1126.02,
            "unit": "ms",
            "extra": "min 1123.0ms, stddev 3.05ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1243.13,
            "unit": "ms",
            "extra": "min 1238.16ms, stddev 3.23ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1114,
            "unit": "ms",
            "extra": "min 1106.02ms, stddev 3.64ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85.97,
            "unit": "ms",
            "extra": "min 83.99ms, stddev 0.9ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.91,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.42ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.02ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2269.03,
            "unit": "ms",
            "extra": "min 2256.06ms, stddev 6.91ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1794,
            "unit": "ms",
            "extra": "min 1786.92ms, stddev 6.49ms"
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
        "date": 1786679357639,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1800.99,
            "unit": "ms",
            "extra": "min 1798.13ms, stddev 639.97ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1363.31,
            "unit": "ms",
            "extra": "min 1338.59ms, stddev 272.65ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.92,
            "unit": "ms",
            "extra": "min 45.88ms, stddev 0.58ms"
          },
          {
            "name": "small/asset_search",
            "value": 85.98,
            "unit": "ms",
            "extra": "min 84.0ms, stddev 1.94ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 42.0ms, stddev 0.41ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 136.02,
            "unit": "ms",
            "extra": "min 134.96ms, stddev 30.76ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 108.93,
            "unit": "ms",
            "extra": "min 107.99ms, stddev 0.7ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1797.82,
            "unit": "ms",
            "extra": "min 1745.86ms, stddev 28.89ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1418.64,
            "unit": "ms",
            "extra": "min 1409.3ms, stddev 11.58ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1134.07,
            "unit": "ms",
            "extra": "min 1125.98ms, stddev 5.0ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1133.69,
            "unit": "ms",
            "extra": "min 1127.65ms, stddev 4.14ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1254,
            "unit": "ms",
            "extra": "min 1248.97ms, stddev 2.55ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1120.05,
            "unit": "ms",
            "extra": "min 1116.08ms, stddev 3.02ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85.02,
            "unit": "ms",
            "extra": "min 84.95ms, stddev 0.44ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 42.01ms, stddev 0.41ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.01ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2277.11,
            "unit": "ms",
            "extra": "min 2273.9ms, stddev 11.57ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1800.97,
            "unit": "ms",
            "extra": "min 1796.99ms, stddev 6.13ms"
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
        "date": 1786761836799,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1859.45,
            "unit": "ms",
            "extra": "min 1801.9ms, stddev 713.05ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1409.52,
            "unit": "ms",
            "extra": "min 1391.22ms, stddev 273.87ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.92,
            "unit": "ms",
            "extra": "min 45.93ms, stddev 0.71ms"
          },
          {
            "name": "small/asset_search",
            "value": 87.06,
            "unit": "ms",
            "extra": "min 86.82ms, stddev 1.28ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.93,
            "unit": "ms",
            "extra": "min 42.89ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.45ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 139,
            "unit": "ms",
            "extra": "min 138.0ms, stddev 0.46ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 110.99,
            "unit": "ms",
            "extra": "min 109.01ms, stddev 1.37ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1907.18,
            "unit": "ms",
            "extra": "min 1848.98ms, stddev 46.49ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1470.58,
            "unit": "ms",
            "extra": "min 1447.75ms, stddev 35.04ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1137.95,
            "unit": "ms",
            "extra": "min 1132.99ms, stddev 6.99ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1141,
            "unit": "ms",
            "extra": "min 1124.09ms, stddev 9.93ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1259.97,
            "unit": "ms",
            "extra": "min 1249.16ms, stddev 7.06ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1128.86,
            "unit": "ms",
            "extra": "min 1117.96ms, stddev 6.25ms"
          },
          {
            "name": "whale/asset_search",
            "value": 87.99,
            "unit": "ms",
            "extra": "min 85.01ms, stddev 1.62ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.87ms, stddev 0.45ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.54ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2296.97,
            "unit": "ms",
            "extra": "min 2285.14ms, stddev 23.8ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1826,
            "unit": "ms",
            "extra": "min 1810.93ms, stddev 21.94ms"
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
        "date": 1786848813698,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1853.1,
            "unit": "ms",
            "extra": "min 1799.68ms, stddev 654.99ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1387.34,
            "unit": "ms",
            "extra": "min 1378.33ms, stddev 283.22ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.13,
            "unit": "ms",
            "extra": "min 46.01ms, stddev 0.51ms"
          },
          {
            "name": "small/asset_search",
            "value": 86.99,
            "unit": "ms",
            "extra": "min 85.98ms, stddev 0.78ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 42.87ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.12,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.41ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 137.99,
            "unit": "ms",
            "extra": "min 136.94ms, stddev 0.77ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 109.98,
            "unit": "ms",
            "extra": "min 109.02ms, stddev 0.82ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1800.92,
            "unit": "ms",
            "extra": "min 1798.87ms, stddev 30.41ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1440.44,
            "unit": "ms",
            "extra": "min 1424.91ms, stddev 20.92ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1132,
            "unit": "ms",
            "extra": "min 1129.0ms, stddev 2.62ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1134.03,
            "unit": "ms",
            "extra": "min 1132.1ms, stddev 1.75ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1255.89,
            "unit": "ms",
            "extra": "min 1252.07ms, stddev 2.97ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1121.95,
            "unit": "ms",
            "extra": "min 1120.98ms, stddev 3.73ms"
          },
          {
            "name": "whale/asset_search",
            "value": 86,
            "unit": "ms",
            "extra": "min 85.0ms, stddev 0.7ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.92,
            "unit": "ms",
            "extra": "min 42.88ms, stddev 0.02ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.04,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.41ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2295.02,
            "unit": "ms",
            "extra": "min 2279.06ms, stddev 11.11ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1816.05,
            "unit": "ms",
            "extra": "min 1808.22ms, stddev 4.46ms"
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
        "date": 1786935170781,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1905.73,
            "unit": "ms",
            "extra": "min 1851.61ms, stddev 624.16ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1396.7,
            "unit": "ms",
            "extra": "min 1392.62ms, stddev 275.91ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 46.95,
            "unit": "ms",
            "extra": "min 45.93ms, stddev 0.55ms"
          },
          {
            "name": "small/asset_search",
            "value": 87.97,
            "unit": "ms",
            "extra": "min 85.04ms, stddev 1.63ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.98,
            "unit": "ms",
            "extra": "min 42.91ms, stddev 0.43ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 42.9,
            "unit": "ms",
            "extra": "min 42.0ms, stddev 0.53ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 138.13,
            "unit": "ms",
            "extra": "min 135.99ms, stddev 1.46ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 109,
            "unit": "ms",
            "extra": "min 108.02ms, stddev 1.13ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1800.32,
            "unit": "ms",
            "extra": "min 1798.14ms, stddev 27.05ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1439.89,
            "unit": "ms",
            "extra": "min 1433.79ms, stddev 13.78ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1141.95,
            "unit": "ms",
            "extra": "min 1127.1ms, stddev 8.34ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1137.99,
            "unit": "ms",
            "extra": "min 1132.91ms, stddev 8.02ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1253.95,
            "unit": "ms",
            "extra": "min 1241.92ms, stddev 9.73ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1123.98,
            "unit": "ms",
            "extra": "min 1117.07ms, stddev 6.88ms"
          },
          {
            "name": "whale/asset_search",
            "value": 86.01,
            "unit": "ms",
            "extra": "min 83.95ms, stddev 1.59ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.91,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.42ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.98ms, stddev 0.01ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2283.95,
            "unit": "ms",
            "extra": "min 2278.0ms, stddev 4.33ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1816.99,
            "unit": "ms",
            "extra": "min 1800.96ms, stddev 9.08ms"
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
        "date": 1787021215753,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1477.66,
            "unit": "ms",
            "extra": "min 1277.79ms, stddev 450.4ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1236.94,
            "unit": "ms",
            "extra": "min 1023.99ms, stddev 167.68ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.82,
            "unit": "ms",
            "extra": "min 44.93ms, stddev 0.53ms"
          },
          {
            "name": "small/asset_search",
            "value": 73.93,
            "unit": "ms",
            "extra": "min 72.7ms, stddev 1.34ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.1,
            "unit": "ms",
            "extra": "min 41.97ms, stddev 0.49ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.97,
            "unit": "ms",
            "extra": "min 41.89ms, stddev 0.05ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 107.03,
            "unit": "ms",
            "extra": "min 104.92ms, stddev 3.16ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 101.99,
            "unit": "ms",
            "extra": "min 86.1ms, stddev 9.23ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1325.73,
            "unit": "ms",
            "extra": "min 1120.89ms, stddev 102.66ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1157.83,
            "unit": "ms",
            "extra": "min 984.42ms, stddev 161.12ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 873.96,
            "unit": "ms",
            "extra": "min 847.19ms, stddev 12.41ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 875.17,
            "unit": "ms",
            "extra": "min 841.0ms, stddev 19.79ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 964.05,
            "unit": "ms",
            "extra": "min 934.07ms, stddev 19.61ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 866.03,
            "unit": "ms",
            "extra": "min 840.99ms, stddev 17.28ms"
          },
          {
            "name": "whale/asset_search",
            "value": 73.91,
            "unit": "ms",
            "extra": "min 70.97ms, stddev 1.85ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.84,
            "unit": "ms",
            "extra": "min 41.86ms, stddev 0.46ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42.3,
            "unit": "ms",
            "extra": "min 41.91ms, stddev 0.43ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1771.99,
            "unit": "ms",
            "extra": "min 1721.06ms, stddev 64.21ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1649.06,
            "unit": "ms",
            "extra": "min 1405.18ms, stddev 205.0ms"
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
        "date": 1787107826666,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1745.26,
            "unit": "ms",
            "extra": "min 1744.82ms, stddev 662.71ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1357.8,
            "unit": "ms",
            "extra": "min 1349.67ms, stddev 286.08ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.93,
            "unit": "ms",
            "extra": "min 45.92ms, stddev 0.01ms"
          },
          {
            "name": "small/asset_search",
            "value": 85.01,
            "unit": "ms",
            "extra": "min 84.95ms, stddev 0.55ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 42.92ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 41.96ms, stddev 0.02ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.02,
            "unit": "ms",
            "extra": "min 126.93ms, stddev 0.89ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 102.99,
            "unit": "ms",
            "extra": "min 101.99ms, stddev 1.0ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1736.81,
            "unit": "ms",
            "extra": "min 1692.6ms, stddev 26.97ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1424.96,
            "unit": "ms",
            "extra": "min 1420.02ms, stddev 14.13ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1201.98,
            "unit": "ms",
            "extra": "min 1198.02ms, stddev 1.72ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1201,
            "unit": "ms",
            "extra": "min 1198.97ms, stddev 1.5ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1321.11,
            "unit": "ms",
            "extra": "min 1315.17ms, stddev 3.11ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1189.13,
            "unit": "ms",
            "extra": "min 1186.01ms, stddev 1.85ms"
          },
          {
            "name": "whale/asset_search",
            "value": 85,
            "unit": "ms",
            "extra": "min 84.98ms, stddev 0.51ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 42.93ms, stddev 0.02ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 42,
            "unit": "ms",
            "extra": "min 41.95ms, stddev 0.52ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2434.11,
            "unit": "ms",
            "extra": "min 2419.99ms, stddev 8.01ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1900,
            "unit": "ms",
            "extra": "min 1889.92ms, stddev 6.94ms"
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
        "date": 1787194045645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1321.59,
            "unit": "ms",
            "extra": "min 1120.19ms, stddev 478.68ms"
          },
          {
            "name": "small/user_unlock",
            "value": 992.68,
            "unit": "ms",
            "extra": "min 902.9ms, stddev 192.09ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 44.77,
            "unit": "ms",
            "extra": "min 43.95ms, stddev 0.5ms"
          },
          {
            "name": "small/asset_search",
            "value": 69.96,
            "unit": "ms",
            "extra": "min 69.77ms, stddev 0.44ms"
          },
          {
            "name": "small/manual_balances",
            "value": 41.92,
            "unit": "ms",
            "extra": "min 41.89ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.91,
            "unit": "ms",
            "extra": "min 41.78ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 100.96,
            "unit": "ms",
            "extra": "min 100.12ms, stddev 4.52ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.99,
            "unit": "ms",
            "extra": "min 79.97ms, stddev 15.43ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1120.66,
            "unit": "ms",
            "extra": "min 1119.67ms, stddev 72.49ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 945.19,
            "unit": "ms",
            "extra": "min 939.79ms, stddev 84.49ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 822.91,
            "unit": "ms",
            "extra": "min 815.98ms, stddev 23.51ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 823,
            "unit": "ms",
            "extra": "min 821.01ms, stddev 1.69ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 905.01,
            "unit": "ms",
            "extra": "min 901.09ms, stddev 60.33ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 815.08,
            "unit": "ms",
            "extra": "min 813.0ms, stddev 33.09ms"
          },
          {
            "name": "whale/asset_search",
            "value": 70.05,
            "unit": "ms",
            "extra": "min 70.0ms, stddev 2.61ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 41.91,
            "unit": "ms",
            "extra": "min 41.83ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.87,
            "unit": "ms",
            "extra": "min 41.79ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1668,
            "unit": "ms",
            "extra": "min 1640.04ms, stddev 13.73ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1429.9,
            "unit": "ms",
            "extra": "min 1317.06ms, stddev 103.16ms"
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
        "date": 1787280934171,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1483.16,
            "unit": "ms",
            "extra": "min 1481.06ms, stddev 615.41ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1200.63,
            "unit": "ms",
            "extra": "min 1174.08ms, stddev 227.5ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 45.88,
            "unit": "ms",
            "extra": "min 45.75ms, stddev 0.08ms"
          },
          {
            "name": "small/asset_search",
            "value": 81.84,
            "unit": "ms",
            "extra": "min 80.83ms, stddev 0.86ms"
          },
          {
            "name": "small/manual_balances",
            "value": 42.93,
            "unit": "ms",
            "extra": "min 42.77ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 41.99,
            "unit": "ms",
            "extra": "min 41.82ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 125.05,
            "unit": "ms",
            "extra": "min 124.78ms, stddev 12.91ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 95.16,
            "unit": "ms",
            "extra": "min 93.0ms, stddev 1.88ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1471.85,
            "unit": "ms",
            "extra": "min 1429.74ms, stddev 27.94ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1361.92,
            "unit": "ms",
            "extra": "min 1245.95ms, stddev 190.36ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1112.93,
            "unit": "ms",
            "extra": "min 1100.18ms, stddev 8.96ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1112.83,
            "unit": "ms",
            "extra": "min 1093.13ms, stddev 14.39ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1216.03,
            "unit": "ms",
            "extra": "min 1198.86ms, stddev 17.56ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1108.81,
            "unit": "ms",
            "extra": "min 1079.99ms, stddev 14.83ms"
          },
          {
            "name": "whale/asset_search",
            "value": 81.14,
            "unit": "ms",
            "extra": "min 80.89ms, stddev 0.49ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 42.86,
            "unit": "ms",
            "extra": "min 42.65ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 41.95,
            "unit": "ms",
            "extra": "min 41.87ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2262.94,
            "unit": "ms",
            "extra": "min 2221.04ms, stddev 21.44ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1833.98,
            "unit": "ms",
            "extra": "min 1794.2ms, stddev 36.62ms"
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
        "date": 1787366684265,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1690.99,
            "unit": "ms",
            "extra": "min 1686.74ms, stddev 1565.09ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1258.81,
            "unit": "ms",
            "extra": "min 1249.71ms, stddev 367.45ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.51,
            "unit": "ms",
            "extra": "min 5.42ms, stddev 0.06ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.89,
            "unit": "ms",
            "extra": "min 34.61ms, stddev 0.18ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.82,
            "unit": "ms",
            "extra": "min 1.73ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 103.94,
            "unit": "ms",
            "extra": "min 101.97ms, stddev 1.2ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 77.29,
            "unit": "ms",
            "extra": "min 76.57ms, stddev 0.48ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1687.82,
            "unit": "ms",
            "extra": "min 1685.42ms, stddev 2.52ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1318.49,
            "unit": "ms",
            "extra": "min 1317.08ms, stddev 2.26ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1039.73,
            "unit": "ms",
            "extra": "min 1037.39ms, stddev 2.15ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1041.22,
            "unit": "ms",
            "extra": "min 1036.58ms, stddev 2.63ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1149.46,
            "unit": "ms",
            "extra": "min 1149.06ms, stddev 2.4ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1030.62,
            "unit": "ms",
            "extra": "min 1028.9ms, stddev 3.01ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.2,
            "unit": "ms",
            "extra": "min 34.89ms, stddev 0.5ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 2.01ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.85,
            "unit": "ms",
            "extra": "min 1.76ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2469.45,
            "unit": "ms",
            "extra": "min 2466.34ms, stddev 5.17ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1742.54,
            "unit": "ms",
            "extra": "min 1740.65ms, stddev 3.68ms"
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
        "date": 1787453721110,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1795.27,
            "unit": "ms",
            "extra": "min 1794.2ms, stddev 1714.51ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1299.01,
            "unit": "ms",
            "extra": "min 1292.94ms, stddev 388.25ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.04,
            "unit": "ms",
            "extra": "min 5.89ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 38.19,
            "unit": "ms",
            "extra": "min 37.45ms, stddev 0.47ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.21,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.78ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 110.05,
            "unit": "ms",
            "extra": "min 109.4ms, stddev 0.64ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.49,
            "unit": "ms",
            "extra": "min 80.39ms, stddev 0.78ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1847.53,
            "unit": "ms",
            "extra": "min 1792.58ms, stddev 31.28ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1381.58,
            "unit": "ms",
            "extra": "min 1372.57ms, stddev 9.74ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1058.2,
            "unit": "ms",
            "extra": "min 1055.92ms, stddev 4.1ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1059.33,
            "unit": "ms",
            "extra": "min 1052.96ms, stddev 2.83ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1167.35,
            "unit": "ms",
            "extra": "min 1164.59ms, stddev 2.51ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1052.32,
            "unit": "ms",
            "extra": "min 1046.92ms, stddev 3.13ms"
          },
          {
            "name": "whale/asset_search",
            "value": 38.91,
            "unit": "ms",
            "extra": "min 38.81ms, stddev 0.77ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.35,
            "unit": "ms",
            "extra": "min 2.16ms, stddev 0.09ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2518.25,
            "unit": "ms",
            "extra": "min 2507.63ms, stddev 6.34ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1798.68,
            "unit": "ms",
            "extra": "min 1794.39ms, stddev 4.86ms"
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
        "date": 1787540152957,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1427.91,
            "unit": "ms",
            "extra": "min 1333.37ms, stddev 1306.66ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1096.33,
            "unit": "ms",
            "extra": "min 977.52ms, stddev 316.88ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.18,
            "unit": "ms",
            "extra": "min 4.1ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 28.49,
            "unit": "ms",
            "extra": "min 27.74ms, stddev 0.9ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.59,
            "unit": "ms",
            "extra": "min 1.47ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.37,
            "unit": "ms",
            "extra": "min 1.26ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 75.46,
            "unit": "ms",
            "extra": "min 72.5ms, stddev 7.16ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 54.83,
            "unit": "ms",
            "extra": "min 52.58ms, stddev 21.01ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1377.53,
            "unit": "ms",
            "extra": "min 1325.94ms, stddev 29.57ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1073.95,
            "unit": "ms",
            "extra": "min 1030.97ms, stddev 26.96ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 889.34,
            "unit": "ms",
            "extra": "min 881.32ms, stddev 6.73ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 887.45,
            "unit": "ms",
            "extra": "min 880.97ms, stddev 4.43ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 974.54,
            "unit": "ms",
            "extra": "min 970.82ms, stddev 6.05ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 880.7,
            "unit": "ms",
            "extra": "min 871.74ms, stddev 5.86ms"
          },
          {
            "name": "whale/asset_search",
            "value": 27.76,
            "unit": "ms",
            "extra": "min 27.37ms, stddev 1.26ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.58ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.4,
            "unit": "ms",
            "extra": "min 1.38ms, stddev 0.03ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 2057.88,
            "unit": "ms",
            "extra": "min 2045.24ms, stddev 18.82ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1520.14,
            "unit": "ms",
            "extra": "min 1458.09ms, stddev 105.99ms"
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
        "date": 1787626155773,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1690.43,
            "unit": "ms",
            "extra": "min 1687.37ms, stddev 1685.77ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1257.33,
            "unit": "ms",
            "extra": "min 1247.53ms, stddev 408.17ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.47,
            "unit": "ms",
            "extra": "min 5.34ms, stddev 0.07ms"
          },
          {
            "name": "small/asset_search",
            "value": 36.71,
            "unit": "ms",
            "extra": "min 36.31ms, stddev 0.23ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.12ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 92.16,
            "unit": "ms",
            "extra": "min 91.06ms, stddev 1.3ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 68.08,
            "unit": "ms",
            "extra": "min 67.2ms, stddev 0.5ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1741.18,
            "unit": "ms",
            "extra": "min 1687.64ms, stddev 30.71ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1336.38,
            "unit": "ms",
            "extra": "min 1328.42ms, stddev 9.05ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1139.75,
            "unit": "ms",
            "extra": "min 1135.9ms, stddev 2.89ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1139.91,
            "unit": "ms",
            "extra": "min 1136.26ms, stddev 4.33ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1251.07,
            "unit": "ms",
            "extra": "min 1249.48ms, stddev 3.26ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1134.14,
            "unit": "ms",
            "extra": "min 1127.49ms, stddev 3.84ms"
          },
          {
            "name": "whale/asset_search",
            "value": 37.22,
            "unit": "ms",
            "extra": "min 36.26ms, stddev 0.86ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.12ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.68ms, stddev 0.13ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1663.51,
            "unit": "ms",
            "extra": "min 1658.35ms, stddev 5.49ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1844.12,
            "unit": "ms",
            "extra": "min 1832.66ms, stddev 12.2ms"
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
        "date": 1787713093447,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1738.87,
            "unit": "ms",
            "extra": "min 1736.87ms, stddev 1596.75ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1265.22,
            "unit": "ms",
            "extra": "min 1254.44ms, stddev 397.12ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.6,
            "unit": "ms",
            "extra": "min 5.37ms, stddev 0.18ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.44,
            "unit": "ms",
            "extra": "min 35.24ms, stddev 0.39ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.11ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.84,
            "unit": "ms",
            "extra": "min 1.82ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 103.81,
            "unit": "ms",
            "extra": "min 102.01ms, stddev 1.17ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 78.17,
            "unit": "ms",
            "extra": "min 77.72ms, stddev 0.8ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1736.31,
            "unit": "ms",
            "extra": "min 1691.17ms, stddev 25.01ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1327.61,
            "unit": "ms",
            "extra": "min 1324.6ms, stddev 9.16ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1050.72,
            "unit": "ms",
            "extra": "min 1045.26ms, stddev 3.14ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1049.25,
            "unit": "ms",
            "extra": "min 1047.59ms, stddev 2.46ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1158.01,
            "unit": "ms",
            "extra": "min 1154.38ms, stddev 2.16ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1042.27,
            "unit": "ms",
            "extra": "min 1040.0ms, stddev 2.27ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.49,
            "unit": "ms",
            "extra": "min 35.28ms, stddev 0.32ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.16,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.86,
            "unit": "ms",
            "extra": "min 1.78ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1580.89,
            "unit": "ms",
            "extra": "min 1575.68ms, stddev 2.81ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1785.78,
            "unit": "ms",
            "extra": "min 1760.91ms, stddev 17.38ms"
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
        "date": 1787832082728,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1543.68,
            "unit": "ms",
            "extra": "min 1535.19ms, stddev 1452.26ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1221,
            "unit": "ms",
            "extra": "min 1214.33ms, stddev 330.99ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.4,
            "unit": "ms",
            "extra": "min 5.16ms, stddev 0.17ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.25,
            "unit": "ms",
            "extra": "min 33.74ms, stddev 0.47ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.01,
            "unit": "ms",
            "extra": "min 2.0ms, stddev 0.14ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.71,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 91.47,
            "unit": "ms",
            "extra": "min 91.37ms, stddev 0.84ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 66.72,
            "unit": "ms",
            "extra": "min 65.09ms, stddev 0.75ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1535.99,
            "unit": "ms",
            "extra": "min 1535.1ms, stddev 4.17ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1292.23,
            "unit": "ms",
            "extra": "min 1285.74ms, stddev 20.37ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1059.82,
            "unit": "ms",
            "extra": "min 1056.46ms, stddev 1.84ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1061.01,
            "unit": "ms",
            "extra": "min 1055.78ms, stddev 3.12ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1169.89,
            "unit": "ms",
            "extra": "min 1164.72ms, stddev 3.72ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1052.38,
            "unit": "ms",
            "extra": "min 1050.61ms, stddev 1.29ms"
          },
          {
            "name": "whale/asset_search",
            "value": 34.71,
            "unit": "ms",
            "extra": "min 34.16ms, stddev 0.52ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.3,
            "unit": "ms",
            "extra": "min 2.08ms, stddev 0.17ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.14ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1573.25,
            "unit": "ms",
            "extra": "min 1565.75ms, stddev 3.72ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1723.76,
            "unit": "ms",
            "extra": "min 1711.72ms, stddev 5.43ms"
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
        "date": 1787923621276,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2053.53,
            "unit": "ms",
            "extra": "min 2038.3ms, stddev 1701.29ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1353.06,
            "unit": "ms",
            "extra": "min 1300.55ms, stddev 456.82ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.31,
            "unit": "ms",
            "extra": "min 6.19ms, stddev 0.06ms"
          },
          {
            "name": "small/asset_search",
            "value": 42.76,
            "unit": "ms",
            "extra": "min 41.78ms, stddev 0.54ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.43,
            "unit": "ms",
            "extra": "min 2.38ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 111.15,
            "unit": "ms",
            "extra": "min 110.08ms, stddev 1.1ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 74.71,
            "unit": "ms",
            "extra": "min 74.02ms, stddev 0.69ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2063.02,
            "unit": "ms",
            "extra": "min 1997.51ms, stddev 35.87ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1425.83,
            "unit": "ms",
            "extra": "min 1377.55ms, stddev 28.11ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1125.8,
            "unit": "ms",
            "extra": "min 1125.34ms, stddev 2.44ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1129.68,
            "unit": "ms",
            "extra": "min 1126.2ms, stddev 1.75ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1237.17,
            "unit": "ms",
            "extra": "min 1234.53ms, stddev 2.65ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1117.64,
            "unit": "ms",
            "extra": "min 1117.04ms, stddev 1.62ms"
          },
          {
            "name": "whale/asset_search",
            "value": 42.54,
            "unit": "ms",
            "extra": "min 41.85ms, stddev 0.72ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.37,
            "unit": "ms",
            "extra": "min 2.32ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1705.18,
            "unit": "ms",
            "extra": "min 1701.15ms, stddev 4.77ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1851.36,
            "unit": "ms",
            "extra": "min 1847.74ms, stddev 6.72ms"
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
        "date": 1787991654032,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1637.2,
            "unit": "ms",
            "extra": "min 1615.4ms, stddev 1618.18ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1208.68,
            "unit": "ms",
            "extra": "min 1062.69ms, stddev 506.7ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.85,
            "unit": "ms",
            "extra": "min 4.82ms, stddev 0.09ms"
          },
          {
            "name": "small/asset_search",
            "value": 32.84,
            "unit": "ms",
            "extra": "min 32.58ms, stddev 0.38ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.81ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.52ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 87.37,
            "unit": "ms",
            "extra": "min 85.34ms, stddev 0.96ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 61.37,
            "unit": "ms",
            "extra": "min 59.15ms, stddev 37.08ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1690.52,
            "unit": "ms",
            "extra": "min 1583.71ms, stddev 116.45ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1209.53,
            "unit": "ms",
            "extra": "min 1186.28ms, stddev 102.68ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 885.08,
            "unit": "ms",
            "extra": "min 881.51ms, stddev 3.84ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 883.74,
            "unit": "ms",
            "extra": "min 880.44ms, stddev 4.8ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 972.67,
            "unit": "ms",
            "extra": "min 968.07ms, stddev 5.42ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 877.09,
            "unit": "ms",
            "extra": "min 873.92ms, stddev 4.8ms"
          },
          {
            "name": "whale/asset_search",
            "value": 32.82,
            "unit": "ms",
            "extra": "min 32.36ms, stddev 1.56ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.04ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.55ms, stddev 0.04ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1337.39,
            "unit": "ms",
            "extra": "min 1331.11ms, stddev 11.97ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1636.83,
            "unit": "ms",
            "extra": "min 1582.2ms, stddev 255.14ms"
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
        "date": 1788074417421,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1458.11,
            "unit": "ms",
            "extra": "min 1427.1ms, stddev 1213.37ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1030.86,
            "unit": "ms",
            "extra": "min 996.95ms, stddev 321.61ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.06,
            "unit": "ms",
            "extra": "min 4.91ms, stddev 0.1ms"
          },
          {
            "name": "small/asset_search",
            "value": 32.59,
            "unit": "ms",
            "extra": "min 32.41ms, stddev 0.11ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.79,
            "unit": "ms",
            "extra": "min 1.64ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 83.23,
            "unit": "ms",
            "extra": "min 82.41ms, stddev 0.65ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 55.98,
            "unit": "ms",
            "extra": "min 55.13ms, stddev 0.77ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1425.79,
            "unit": "ms",
            "extra": "min 1424.49ms, stddev 0.78ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1051.23,
            "unit": "ms",
            "extra": "min 1049.27ms, stddev 31.39ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 848.19,
            "unit": "ms",
            "extra": "min 839.8ms, stddev 9.05ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 844.42,
            "unit": "ms",
            "extra": "min 840.07ms, stddev 3.55ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 929.34,
            "unit": "ms",
            "extra": "min 928.93ms, stddev 5.63ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 835.35,
            "unit": "ms",
            "extra": "min 831.61ms, stddev 5.25ms"
          },
          {
            "name": "whale/asset_search",
            "value": 32.69,
            "unit": "ms",
            "extra": "min 32.53ms, stddev 0.35ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 2.14ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.78,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1269.84,
            "unit": "ms",
            "extra": "min 1264.67ms, stddev 5.9ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1410.62,
            "unit": "ms",
            "extra": "min 1397.05ms, stddev 6.75ms"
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
        "date": 1788161766859,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2210.12,
            "unit": "ms",
            "extra": "min 2160.13ms, stddev 1810.5ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1411.83,
            "unit": "ms",
            "extra": "min 1359.04ms, stddev 451.95ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.56,
            "unit": "ms",
            "extra": "min 7.24ms, stddev 0.15ms"
          },
          {
            "name": "small/asset_search",
            "value": 45.88,
            "unit": "ms",
            "extra": "min 44.41ms, stddev 1.44ms"
          },
          {
            "name": "small/manual_balances",
            "value": 3,
            "unit": "ms",
            "extra": "min 2.84ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.47,
            "unit": "ms",
            "extra": "min 2.25ms, stddev 0.24ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 136.64,
            "unit": "ms",
            "extra": "min 134.5ms, stddev 1.03ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 90.67,
            "unit": "ms",
            "extra": "min 89.17ms, stddev 1.41ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2158.63,
            "unit": "ms",
            "extra": "min 2054.33ms, stddev 77.99ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1436.03,
            "unit": "ms",
            "extra": "min 1425.27ms, stddev 21.36ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1047.76,
            "unit": "ms",
            "extra": "min 1042.75ms, stddev 3.15ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1049.86,
            "unit": "ms",
            "extra": "min 1044.86ms, stddev 3.51ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1158.23,
            "unit": "ms",
            "extra": "min 1154.72ms, stddev 3.07ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1040.46,
            "unit": "ms",
            "extra": "min 1034.42ms, stddev 3.92ms"
          },
          {
            "name": "whale/asset_search",
            "value": 46.69,
            "unit": "ms",
            "extra": "min 42.4ms, stddev 2.01ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.81,
            "unit": "ms",
            "extra": "min 2.57ms, stddev 0.15ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.3,
            "unit": "ms",
            "extra": "min 2.19ms, stddev 0.14ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1650.87,
            "unit": "ms",
            "extra": "min 1635.55ms, stddev 8.76ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1797.38,
            "unit": "ms",
            "extra": "min 1785.14ms, stddev 21.8ms"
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
        "date": 1788245354835,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2170.32,
            "unit": "ms",
            "extra": "min 2155.76ms, stddev 1619.61ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1346.6,
            "unit": "ms",
            "extra": "min 1338.9ms, stddev 426.1ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.1,
            "unit": "ms",
            "extra": "min 6.92ms, stddev 0.16ms"
          },
          {
            "name": "small/asset_search",
            "value": 44.14,
            "unit": "ms",
            "extra": "min 43.31ms, stddev 0.77ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.87,
            "unit": "ms",
            "extra": "min 2.49ms, stddev 0.18ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.35,
            "unit": "ms",
            "extra": "min 2.23ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 131.27,
            "unit": "ms",
            "extra": "min 128.78ms, stddev 1.19ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.94,
            "unit": "ms",
            "extra": "min 87.17ms, stddev 1.44ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2063.15,
            "unit": "ms",
            "extra": "min 2008.29ms, stddev 57.57ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1416.18,
            "unit": "ms",
            "extra": "min 1373.06ms, stddev 27.73ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1041.65,
            "unit": "ms",
            "extra": "min 1038.47ms, stddev 7.81ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1040.01,
            "unit": "ms",
            "extra": "min 1038.6ms, stddev 6.51ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1145.91,
            "unit": "ms",
            "extra": "min 1144.08ms, stddev 8.09ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1027.48,
            "unit": "ms",
            "extra": "min 1024.74ms, stddev 7.44ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.74,
            "unit": "ms",
            "extra": "min 41.05ms, stddev 0.6ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1638.94,
            "unit": "ms",
            "extra": "min 1626.1ms, stddev 7.02ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1768.41,
            "unit": "ms",
            "extra": "min 1761.95ms, stddev 11.08ms"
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
        "date": 1788330377361,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2223.34,
            "unit": "ms",
            "extra": "min 2143.73ms, stddev 1630.75ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1404.33,
            "unit": "ms",
            "extra": "min 1350.86ms, stddev 430.93ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.33,
            "unit": "ms",
            "extra": "min 6.67ms, stddev 0.37ms"
          },
          {
            "name": "small/asset_search",
            "value": 44.44,
            "unit": "ms",
            "extra": "min 43.14ms, stddev 1.73ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.69,
            "unit": "ms",
            "extra": "min 2.43ms, stddev 0.2ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.35,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.18ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 133.95,
            "unit": "ms",
            "extra": "min 128.14ms, stddev 3.5ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 90.25,
            "unit": "ms",
            "extra": "min 87.77ms, stddev 1.67ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2104.15,
            "unit": "ms",
            "extra": "min 2052.36ms, stddev 42.39ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1436.13,
            "unit": "ms",
            "extra": "min 1404.9ms, stddev 15.12ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1052.23,
            "unit": "ms",
            "extra": "min 1050.44ms, stddev 4.36ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1055.79,
            "unit": "ms",
            "extra": "min 1050.85ms, stddev 4.17ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1165.12,
            "unit": "ms",
            "extra": "min 1163.01ms, stddev 4.13ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1047.17,
            "unit": "ms",
            "extra": "min 1040.02ms, stddev 4.63ms"
          },
          {
            "name": "whale/asset_search",
            "value": 42.25,
            "unit": "ms",
            "extra": "min 40.95ms, stddev 2.03ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.61,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.24,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.11ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1648.03,
            "unit": "ms",
            "extra": "min 1633.64ms, stddev 8.13ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1788.95,
            "unit": "ms",
            "extra": "min 1779.2ms, stddev 17.57ms"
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
        "date": 1788416884993,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1583.07,
            "unit": "ms",
            "extra": "min 1565.33ms, stddev 1326.94ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1110.85,
            "unit": "ms",
            "extra": "min 1065.97ms, stddev 442.29ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.87,
            "unit": "ms",
            "extra": "min 4.79ms, stddev 0.07ms"
          },
          {
            "name": "small/asset_search",
            "value": 32.76,
            "unit": "ms",
            "extra": "min 32.53ms, stddev 0.23ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.9,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.02ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.59ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.11,
            "unit": "ms",
            "extra": "min 85.54ms, stddev 0.79ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.71,
            "unit": "ms",
            "extra": "min 58.33ms, stddev 1.6ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1584.53,
            "unit": "ms",
            "extra": "min 1583.84ms, stddev 22.13ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1203.5,
            "unit": "ms",
            "extra": "min 1098.37ms, stddev 70.72ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 890.94,
            "unit": "ms",
            "extra": "min 885.97ms, stddev 5.53ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 887.98,
            "unit": "ms",
            "extra": "min 885.66ms, stddev 6.2ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 971.03,
            "unit": "ms",
            "extra": "min 970.12ms, stddev 5.13ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 875.23,
            "unit": "ms",
            "extra": "min 873.19ms, stddev 4.6ms"
          },
          {
            "name": "whale/asset_search",
            "value": 33.12,
            "unit": "ms",
            "extra": "min 32.24ms, stddev 0.48ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.87,
            "unit": "ms",
            "extra": "min 1.82ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.51ms, stddev 0.04ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1334.59,
            "unit": "ms",
            "extra": "min 1327.43ms, stddev 4.68ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1692.81,
            "unit": "ms",
            "extra": "min 1488.6ms, stddev 121.92ms"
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
        "date": 1788503615007,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2108.07,
            "unit": "ms",
            "extra": "min 2084.23ms, stddev 1672.37ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1380.03,
            "unit": "ms",
            "extra": "min 1373.72ms, stddev 419.06ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.5,
            "unit": "ms",
            "extra": "min 6.43ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 42.85,
            "unit": "ms",
            "extra": "min 42.33ms, stddev 0.4ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.43ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.05ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 129.36,
            "unit": "ms",
            "extra": "min 127.94ms, stddev 0.94ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.7,
            "unit": "ms",
            "extra": "min 85.83ms, stddev 0.97ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2106.08,
            "unit": "ms",
            "extra": "min 2105.3ms, stddev 26.21ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1457.71,
            "unit": "ms",
            "extra": "min 1399.67ms, stddev 28.72ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1059.74,
            "unit": "ms",
            "extra": "min 1057.63ms, stddev 2.47ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1062.37,
            "unit": "ms",
            "extra": "min 1058.11ms, stddev 2.7ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1172.07,
            "unit": "ms",
            "extra": "min 1169.36ms, stddev 1.73ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1048.92,
            "unit": "ms",
            "extra": "min 1044.16ms, stddev 3.51ms"
          },
          {
            "name": "whale/asset_search",
            "value": 43.42,
            "unit": "ms",
            "extra": "min 42.42ms, stddev 0.79ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.68,
            "unit": "ms",
            "extra": "min 2.4ms, stddev 0.15ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1662.77,
            "unit": "ms",
            "extra": "min 1661.37ms, stddev 1.46ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1804.81,
            "unit": "ms",
            "extra": "min 1795.76ms, stddev 10.51ms"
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
        "date": 1788589264066,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1801.88,
            "unit": "ms",
            "extra": "min 1740.42ms, stddev 1476.33ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1234.3,
            "unit": "ms",
            "extra": "min 1187.68ms, stddev 378.93ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.95,
            "unit": "ms",
            "extra": "min 5.8ms, stddev 0.08ms"
          },
          {
            "name": "small/asset_search",
            "value": 39.31,
            "unit": "ms",
            "extra": "min 38.23ms, stddev 0.68ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.47,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 99.19,
            "unit": "ms",
            "extra": "min 98.68ms, stddev 2.2ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 68.49,
            "unit": "ms",
            "extra": "min 66.6ms, stddev 1.12ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1793.12,
            "unit": "ms",
            "extra": "min 1738.57ms, stddev 37.65ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1260.92,
            "unit": "ms",
            "extra": "min 1246.16ms, stddev 20.36ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1035.35,
            "unit": "ms",
            "extra": "min 1034.62ms, stddev 0.61ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1036.07,
            "unit": "ms",
            "extra": "min 1033.32ms, stddev 1.41ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1139.16,
            "unit": "ms",
            "extra": "min 1137.74ms, stddev 2.78ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1022.6,
            "unit": "ms",
            "extra": "min 1021.74ms, stddev 2.52ms"
          },
          {
            "name": "whale/asset_search",
            "value": 39.43,
            "unit": "ms",
            "extra": "min 38.85ms, stddev 0.5ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.59,
            "unit": "ms",
            "extra": "min 2.29ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1552.74,
            "unit": "ms",
            "extra": "min 1549.52ms, stddev 2.98ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1726.79,
            "unit": "ms",
            "extra": "min 1715.04ms, stddev 7.02ms"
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
        "date": 1788676453080,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1846.4,
            "unit": "ms",
            "extra": "min 1794.79ms, stddev 1458.35ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1272.32,
            "unit": "ms",
            "extra": "min 1242.24ms, stddev 389.8ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.16,
            "unit": "ms",
            "extra": "min 5.92ms, stddev 0.16ms"
          },
          {
            "name": "small/asset_search",
            "value": 39.81,
            "unit": "ms",
            "extra": "min 39.28ms, stddev 0.33ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.44,
            "unit": "ms",
            "extra": "min 2.29ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 102.3,
            "unit": "ms",
            "extra": "min 100.09ms, stddev 1.99ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 68.84,
            "unit": "ms",
            "extra": "min 67.77ms, stddev 0.89ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1793.22,
            "unit": "ms",
            "extra": "min 1790.43ms, stddev 23.87ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1292.31,
            "unit": "ms",
            "extra": "min 1278.5ms, stddev 16.89ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1036.1,
            "unit": "ms",
            "extra": "min 1034.62ms, stddev 2.88ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1034.07,
            "unit": "ms",
            "extra": "min 1033.82ms, stddev 3.27ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1138.11,
            "unit": "ms",
            "extra": "min 1136.52ms, stddev 2.47ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1022.24,
            "unit": "ms",
            "extra": "min 1019.19ms, stddev 2.75ms"
          },
          {
            "name": "whale/asset_search",
            "value": 39.64,
            "unit": "ms",
            "extra": "min 39.53ms, stddev 0.24ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.45,
            "unit": "ms",
            "extra": "min 2.29ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.11ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1552.03,
            "unit": "ms",
            "extra": "min 1547.76ms, stddev 5.48ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1723.63,
            "unit": "ms",
            "extra": "min 1720.62ms, stddev 9.47ms"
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
        "date": 1788763294235,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2084.49,
            "unit": "ms",
            "extra": "min 2000.16ms, stddev 1646.57ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1397,
            "unit": "ms",
            "extra": "min 1374.27ms, stddev 423.71ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.55,
            "unit": "ms",
            "extra": "min 6.53ms, stddev 0.07ms"
          },
          {
            "name": "small/asset_search",
            "value": 42.3,
            "unit": "ms",
            "extra": "min 41.09ms, stddev 0.76ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.5ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.61,
            "unit": "ms",
            "extra": "min 124.94ms, stddev 2.02ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.92,
            "unit": "ms",
            "extra": "min 85.63ms, stddev 0.71ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2050.26,
            "unit": "ms",
            "extra": "min 2047.34ms, stddev 21.65ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1434.97,
            "unit": "ms",
            "extra": "min 1431.4ms, stddev 23.2ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1056.05,
            "unit": "ms",
            "extra": "min 1054.5ms, stddev 2.15ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1056.88,
            "unit": "ms",
            "extra": "min 1053.54ms, stddev 2.85ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1166.21,
            "unit": "ms",
            "extra": "min 1161.12ms, stddev 3.14ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1041.05,
            "unit": "ms",
            "extra": "min 1039.26ms, stddev 2.14ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 40.74ms, stddev 0.85ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.51,
            "unit": "ms",
            "extra": "min 2.4ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.26,
            "unit": "ms",
            "extra": "min 2.11ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1638.14,
            "unit": "ms",
            "extra": "min 1635.4ms, stddev 2.84ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1783.09,
            "unit": "ms",
            "extra": "min 1775.95ms, stddev 10.52ms"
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
        "date": 1788849288855,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2157.13,
            "unit": "ms",
            "extra": "min 2104.08ms, stddev 1710.57ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1413.37,
            "unit": "ms",
            "extra": "min 1351.69ms, stddev 458.15ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.48,
            "unit": "ms",
            "extra": "min 6.3ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 44.6,
            "unit": "ms",
            "extra": "min 42.97ms, stddev 0.88ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.58,
            "unit": "ms",
            "extra": "min 2.36ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 1.96ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 113.61,
            "unit": "ms",
            "extra": "min 110.9ms, stddev 1.48ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 75.94,
            "unit": "ms",
            "extra": "min 75.66ms, stddev 0.31ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2106.77,
            "unit": "ms",
            "extra": "min 2063.3ms, stddev 20.52ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1487.6,
            "unit": "ms",
            "extra": "min 1425.42ms, stddev 43.08ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1138.29,
            "unit": "ms",
            "extra": "min 1130.85ms, stddev 14.61ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1136.67,
            "unit": "ms",
            "extra": "min 1132.03ms, stddev 4.36ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1245.72,
            "unit": "ms",
            "extra": "min 1237.65ms, stddev 4.02ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1122.55,
            "unit": "ms",
            "extra": "min 1115.96ms, stddev 3.52ms"
          },
          {
            "name": "whale/asset_search",
            "value": 44.07,
            "unit": "ms",
            "extra": "min 42.32ms, stddev 1.38ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.59,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.2ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1714.42,
            "unit": "ms",
            "extra": "min 1707.84ms, stddev 5.51ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1869.95,
            "unit": "ms",
            "extra": "min 1847.81ms, stddev 12.45ms"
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
        "date": 1788935948162,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1425.67,
            "unit": "ms",
            "extra": "min 1375.95ms, stddev 1035.32ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1090.74,
            "unit": "ms",
            "extra": "min 1006.39ms, stddev 386.97ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.68,
            "unit": "ms",
            "extra": "min 4.47ms, stddev 0.21ms"
          },
          {
            "name": "small/asset_search",
            "value": 28.95,
            "unit": "ms",
            "extra": "min 27.8ms, stddev 1.81ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.81,
            "unit": "ms",
            "extra": "min 1.8ms, stddev 0.05ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.51,
            "unit": "ms",
            "extra": "min 1.48ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 73.9,
            "unit": "ms",
            "extra": "min 71.3ms, stddev 4.0ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 122.46,
            "unit": "ms",
            "extra": "min 52.47ms, stddev 53.69ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1433.02,
            "unit": "ms",
            "extra": "min 1378.43ms, stddev 56.38ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1207.69,
            "unit": "ms",
            "extra": "min 1048.13ms, stddev 250.36ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 776.47,
            "unit": "ms",
            "extra": "min 762.25ms, stddev 7.94ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 773.58,
            "unit": "ms",
            "extra": "min 767.83ms, stddev 27.98ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 853.58,
            "unit": "ms",
            "extra": "min 843.75ms, stddev 8.06ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 763.37,
            "unit": "ms",
            "extra": "min 762.32ms, stddev 7.56ms"
          },
          {
            "name": "whale/asset_search",
            "value": 28.33,
            "unit": "ms",
            "extra": "min 28.24ms, stddev 0.45ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.93,
            "unit": "ms",
            "extra": "min 1.74ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.45ms, stddev 0.12ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1171.39,
            "unit": "ms",
            "extra": "min 1156.11ms, stddev 20.01ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1510.53,
            "unit": "ms",
            "extra": "min 1450.52ms, stddev 97.93ms"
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
        "date": 1789022331616,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2105.64,
            "unit": "ms",
            "extra": "min 2103.86ms, stddev 1622.83ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1382.08,
            "unit": "ms",
            "extra": "min 1370.04ms, stddev 431.98ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.49,
            "unit": "ms",
            "extra": "min 6.47ms, stddev 0.15ms"
          },
          {
            "name": "small/asset_search",
            "value": 42.97,
            "unit": "ms",
            "extra": "min 41.75ms, stddev 0.82ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.47,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.72,
            "unit": "ms",
            "extra": "min 126.65ms, stddev 1.09ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.15,
            "unit": "ms",
            "extra": "min 86.15ms, stddev 0.45ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2106.01,
            "unit": "ms",
            "extra": "min 2104.78ms, stddev 26.01ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1456.6,
            "unit": "ms",
            "extra": "min 1455.45ms, stddev 20.02ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1059.51,
            "unit": "ms",
            "extra": "min 1055.65ms, stddev 2.53ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1059.54,
            "unit": "ms",
            "extra": "min 1057.38ms, stddev 1.26ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1170.07,
            "unit": "ms",
            "extra": "min 1163.74ms, stddev 3.25ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1046.3,
            "unit": "ms",
            "extra": "min 1043.84ms, stddev 1.48ms"
          },
          {
            "name": "whale/asset_search",
            "value": 43.2,
            "unit": "ms",
            "extra": "min 42.41ms, stddev 1.34ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.67,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.29,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1659.81,
            "unit": "ms",
            "extra": "min 1651.49ms, stddev 5.12ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1803.58,
            "unit": "ms",
            "extra": "min 1792.78ms, stddev 6.07ms"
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
        "date": 1789108813036,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1433.93,
            "unit": "ms",
            "extra": "min 1377.91ms, stddev 1137.03ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1157.37,
            "unit": "ms",
            "extra": "min 1009.74ms, stddev 307.92ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.68,
            "unit": "ms",
            "extra": "min 4.53ms, stddev 0.39ms"
          },
          {
            "name": "small/asset_search",
            "value": 30.74,
            "unit": "ms",
            "extra": "min 28.69ms, stddev 1.89ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.9,
            "unit": "ms",
            "extra": "min 1.73ms, stddev 0.16ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.54,
            "unit": "ms",
            "extra": "min 1.42ms, stddev 0.13ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 76.24,
            "unit": "ms",
            "extra": "min 73.17ms, stddev 31.12ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 54.8,
            "unit": "ms",
            "extra": "min 53.91ms, stddev 5.54ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1429.81,
            "unit": "ms",
            "extra": "min 1378.42ms, stddev 27.19ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1057.71,
            "unit": "ms",
            "extra": "min 997.36ms, stddev 76.22ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 803.63,
            "unit": "ms",
            "extra": "min 784.81ms, stddev 11.84ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 801.91,
            "unit": "ms",
            "extra": "min 785.39ms, stddev 10.04ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 877.32,
            "unit": "ms",
            "extra": "min 863.56ms, stddev 8.66ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 792.19,
            "unit": "ms",
            "extra": "min 778.05ms, stddev 7.94ms"
          },
          {
            "name": "whale/asset_search",
            "value": 29.57,
            "unit": "ms",
            "extra": "min 28.65ms, stddev 0.75ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.58,
            "unit": "ms",
            "extra": "min 1.56ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1205.18,
            "unit": "ms",
            "extra": "min 1175.88ms, stddev 28.56ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1555.65,
            "unit": "ms",
            "extra": "min 1458.17ms, stddev 86.74ms"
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
        "date": 1789194486762,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2157.56,
            "unit": "ms",
            "extra": "min 2104.61ms, stddev 1629.05ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1402.57,
            "unit": "ms",
            "extra": "min 1378.18ms, stddev 429.76ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.81,
            "unit": "ms",
            "extra": "min 6.59ms, stddev 0.39ms"
          },
          {
            "name": "small/asset_search",
            "value": 42.71,
            "unit": "ms",
            "extra": "min 42.34ms, stddev 0.9ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.49ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 129.51,
            "unit": "ms",
            "extra": "min 127.27ms, stddev 2.06ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.48,
            "unit": "ms",
            "extra": "min 86.53ms, stddev 0.8ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2156.49,
            "unit": "ms",
            "extra": "min 2104.9ms, stddev 23.04ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1463.45,
            "unit": "ms",
            "extra": "min 1451.59ms, stddev 22.59ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1057.22,
            "unit": "ms",
            "extra": "min 1055.26ms, stddev 3.52ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1055.01,
            "unit": "ms",
            "extra": "min 1052.13ms, stddev 3.99ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1164.24,
            "unit": "ms",
            "extra": "min 1161.46ms, stddev 4.15ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1041.92,
            "unit": "ms",
            "extra": "min 1038.74ms, stddev 3.13ms"
          },
          {
            "name": "whale/asset_search",
            "value": 42.84,
            "unit": "ms",
            "extra": "min 42.56ms, stddev 1.61ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.51,
            "unit": "ms",
            "extra": "min 2.5ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.13ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1656.04,
            "unit": "ms",
            "extra": "min 1640.53ms, stddev 10.98ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1809.15,
            "unit": "ms",
            "extra": "min 1794.14ms, stddev 9.2ms"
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
        "date": 1789282130137,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2204.52,
            "unit": "ms",
            "extra": "min 2158.79ms, stddev 1681.83ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1453.52,
            "unit": "ms",
            "extra": "min 1385.12ms, stddev 436.56ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.1,
            "unit": "ms",
            "extra": "min 6.93ms, stddev 0.22ms"
          },
          {
            "name": "small/asset_search",
            "value": 44.36,
            "unit": "ms",
            "extra": "min 43.47ms, stddev 1.57ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.65,
            "unit": "ms",
            "extra": "min 2.57ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.31,
            "unit": "ms",
            "extra": "min 2.23ms, stddev 0.05ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 133.06,
            "unit": "ms",
            "extra": "min 131.82ms, stddev 1.38ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 89.18,
            "unit": "ms",
            "extra": "min 87.88ms, stddev 0.68ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2157.41,
            "unit": "ms",
            "extra": "min 2155.34ms, stddev 23.6ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1523.33,
            "unit": "ms",
            "extra": "min 1507.23ms, stddev 15.19ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1061.07,
            "unit": "ms",
            "extra": "min 1052.84ms, stddev 7.05ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1059.88,
            "unit": "ms",
            "extra": "min 1054.81ms, stddev 4.96ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1171.07,
            "unit": "ms",
            "extra": "min 1165.91ms, stddev 4.57ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1048.55,
            "unit": "ms",
            "extra": "min 1041.09ms, stddev 4.91ms"
          },
          {
            "name": "whale/asset_search",
            "value": 43.78,
            "unit": "ms",
            "extra": "min 42.94ms, stddev 1.17ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.56,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.23,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1662.11,
            "unit": "ms",
            "extra": "min 1651.43ms, stddev 6.82ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1815.98,
            "unit": "ms",
            "extra": "min 1810.02ms, stddev 5.41ms"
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
        "date": 1789369205585,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2095.14,
            "unit": "ms",
            "extra": "min 2052.17ms, stddev 1631.85ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1417.99,
            "unit": "ms",
            "extra": "min 1362.52ms, stddev 421.56ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.86,
            "unit": "ms",
            "extra": "min 6.67ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 41.51,
            "unit": "ms",
            "extra": "min 41.12ms, stddev 1.49ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.61,
            "unit": "ms",
            "extra": "min 2.52ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.24,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.96,
            "unit": "ms",
            "extra": "min 125.29ms, stddev 0.94ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.69,
            "unit": "ms",
            "extra": "min 85.2ms, stddev 0.87ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2051.48,
            "unit": "ms",
            "extra": "min 2048.93ms, stddev 30.2ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1456.07,
            "unit": "ms",
            "extra": "min 1429.4ms, stddev 22.45ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1054.26,
            "unit": "ms",
            "extra": "min 1042.73ms, stddev 5.59ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1053.76,
            "unit": "ms",
            "extra": "min 1044.28ms, stddev 4.55ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1163.03,
            "unit": "ms",
            "extra": "min 1156.75ms, stddev 3.39ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1036.22,
            "unit": "ms",
            "extra": "min 1028.53ms, stddev 5.21ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.37,
            "unit": "ms",
            "extra": "min 40.81ms, stddev 1.38ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.48,
            "unit": "ms",
            "extra": "min 2.44ms, stddev 0.16ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1646.19,
            "unit": "ms",
            "extra": "min 1629.86ms, stddev 11.94ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1791.95,
            "unit": "ms",
            "extra": "min 1769.35ms, stddev 12.46ms"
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
        "date": 1789454562920,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2052.49,
            "unit": "ms",
            "extra": "min 2029.87ms, stddev 1615.18ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1372.93,
            "unit": "ms",
            "extra": "min 1354.96ms, stddev 423.83ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.63,
            "unit": "ms",
            "extra": "min 6.39ms, stddev 0.19ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.69,
            "unit": "ms",
            "extra": "min 40.19ms, stddev 0.63ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.55,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.3,
            "unit": "ms",
            "extra": "min 123.55ms, stddev 0.8ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 83.62,
            "unit": "ms",
            "extra": "min 83.05ms, stddev 0.99ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2050.72,
            "unit": "ms",
            "extra": "min 1996.36ms, stddev 39.5ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1457.81,
            "unit": "ms",
            "extra": "min 1420.41ms, stddev 19.67ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1044.29,
            "unit": "ms",
            "extra": "min 1042.35ms, stddev 2.0ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1042.11,
            "unit": "ms",
            "extra": "min 1041.26ms, stddev 1.75ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1150.6,
            "unit": "ms",
            "extra": "min 1144.64ms, stddev 4.12ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1028.37,
            "unit": "ms",
            "extra": "min 1024.49ms, stddev 3.11ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.11,
            "unit": "ms",
            "extra": "min 40.33ms, stddev 0.38ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.58,
            "unit": "ms",
            "extra": "min 2.4ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.24,
            "unit": "ms",
            "extra": "min 2.13ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1629.42,
            "unit": "ms",
            "extra": "min 1627.24ms, stddev 4.25ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1765.84,
            "unit": "ms",
            "extra": "min 1760.62ms, stddev 8.82ms"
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
        "date": 1789540806386,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1423.37,
            "unit": "ms",
            "extra": "min 1302.74ms, stddev 1107.31ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1110.59,
            "unit": "ms",
            "extra": "min 943.46ms, stddev 348.71ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.6,
            "unit": "ms",
            "extra": "min 4.36ms, stddev 0.4ms"
          },
          {
            "name": "small/asset_search",
            "value": 28.26,
            "unit": "ms",
            "extra": "min 27.77ms, stddev 2.22ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.86,
            "unit": "ms",
            "extra": "min 1.8ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.54,
            "unit": "ms",
            "extra": "min 1.51ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 71.4,
            "unit": "ms",
            "extra": "min 69.61ms, stddev 2.74ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 55,
            "unit": "ms",
            "extra": "min 49.25ms, stddev 32.13ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1371.27,
            "unit": "ms",
            "extra": "min 1274.85ms, stddev 65.51ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1157.78,
            "unit": "ms",
            "extra": "min 989.48ms, stddev 217.37ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 760.49,
            "unit": "ms",
            "extra": "min 755.81ms, stddev 7.82ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 758.74,
            "unit": "ms",
            "extra": "min 753.29ms, stddev 3.43ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 839.81,
            "unit": "ms",
            "extra": "min 828.45ms, stddev 6.13ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 745.97,
            "unit": "ms",
            "extra": "min 742.05ms, stddev 6.77ms"
          },
          {
            "name": "whale/asset_search",
            "value": 28.05,
            "unit": "ms",
            "extra": "min 27.54ms, stddev 0.32ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.12ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.53,
            "unit": "ms",
            "extra": "min 1.48ms, stddev 0.03ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1152.62,
            "unit": "ms",
            "extra": "min 1135.58ms, stddev 21.4ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1595.3,
            "unit": "ms",
            "extra": "min 1520.5ms, stddev 289.08ms"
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
        "date": 1789627141082,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1313.19,
            "unit": "ms",
            "extra": "min 1228.14ms, stddev 1117.4ms"
          },
          {
            "name": "small/user_unlock",
            "value": 855.79,
            "unit": "ms",
            "extra": "min 779.83ms, stddev 304.88ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.88,
            "unit": "ms",
            "extra": "min 3.51ms, stddev 0.43ms"
          },
          {
            "name": "small/asset_search",
            "value": 25.05,
            "unit": "ms",
            "extra": "min 23.95ms, stddev 1.93ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.41,
            "unit": "ms",
            "extra": "min 1.3ms, stddev 0.21ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.15,
            "unit": "ms",
            "extra": "min 1.04ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 65.65,
            "unit": "ms",
            "extra": "min 58.02ms, stddev 4.67ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 46.08,
            "unit": "ms",
            "extra": "min 42.76ms, stddev 2.86ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1279.59,
            "unit": "ms",
            "extra": "min 1174.81ms, stddev 75.99ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 875.45,
            "unit": "ms",
            "extra": "min 847.55ms, stddev 151.48ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 600.87,
            "unit": "ms",
            "extra": "min 591.63ms, stddev 6.2ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 594.23,
            "unit": "ms",
            "extra": "min 581.83ms, stddev 10.51ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 658.23,
            "unit": "ms",
            "extra": "min 646.81ms, stddev 8.89ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 587.02,
            "unit": "ms",
            "extra": "min 579.72ms, stddev 6.26ms"
          },
          {
            "name": "whale/asset_search",
            "value": 25.53,
            "unit": "ms",
            "extra": "min 24.06ms, stddev 1.36ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.49,
            "unit": "ms",
            "extra": "min 1.28ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.14,
            "unit": "ms",
            "extra": "min 1.03ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 883.65,
            "unit": "ms",
            "extra": "min 865.24ms, stddev 18.82ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1131.51,
            "unit": "ms",
            "extra": "min 1027.59ms, stddev 108.16ms"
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
        "date": 1789713406018,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1793.79,
            "unit": "ms",
            "extra": "min 1752.64ms, stddev 1576.31ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1701.76,
            "unit": "ms",
            "extra": "min 1256.22ms, stddev 803.97ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.1,
            "unit": "ms",
            "extra": "min 5.97ms, stddev 0.09ms"
          },
          {
            "name": "small/asset_search",
            "value": 39.74,
            "unit": "ms",
            "extra": "min 38.46ms, stddev 0.66ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.37,
            "unit": "ms",
            "extra": "min 2.32ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.86ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 101.39,
            "unit": "ms",
            "extra": "min 100.7ms, stddev 8.55ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 69.69,
            "unit": "ms",
            "extra": "min 69.02ms, stddev 4.91ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1796.37,
            "unit": "ms",
            "extra": "min 1742.99ms, stddev 36.23ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1359.26,
            "unit": "ms",
            "extra": "min 1308.43ms, stddev 47.45ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1057.41,
            "unit": "ms",
            "extra": "min 1048.31ms, stddev 7.34ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1059.88,
            "unit": "ms",
            "extra": "min 1033.19ms, stddev 12.96ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1160.01,
            "unit": "ms",
            "extra": "min 1140.53ms, stddev 13.55ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1039.81,
            "unit": "ms",
            "extra": "min 1026.13ms, stddev 9.36ms"
          },
          {
            "name": "whale/asset_search",
            "value": 39.71,
            "unit": "ms",
            "extra": "min 38.4ms, stddev 0.85ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.39,
            "unit": "ms",
            "extra": "min 2.36ms, stddev 0.12ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1582.37,
            "unit": "ms",
            "extra": "min 1552.91ms, stddev 17.82ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1792.41,
            "unit": "ms",
            "extra": "min 1753.13ms, stddev 29.16ms"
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
        "date": 1789799655580,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2158.35,
            "unit": "ms",
            "extra": "min 2104.98ms, stddev 1744.11ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1405.93,
            "unit": "ms",
            "extra": "min 1374.13ms, stddev 429.93ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.08,
            "unit": "ms",
            "extra": "min 6.71ms, stddev 0.32ms"
          },
          {
            "name": "small/asset_search",
            "value": 44.44,
            "unit": "ms",
            "extra": "min 44.06ms, stddev 0.97ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.68,
            "unit": "ms",
            "extra": "min 2.57ms, stddev 0.16ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.31,
            "unit": "ms",
            "extra": "min 2.17ms, stddev 0.11ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 132.2,
            "unit": "ms",
            "extra": "min 127.44ms, stddev 3.08ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 89.59,
            "unit": "ms",
            "extra": "min 85.01ms, stddev 3.03ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2217.22,
            "unit": "ms",
            "extra": "min 2160.13ms, stddev 36.96ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1535.11,
            "unit": "ms",
            "extra": "min 1449.11ms, stddev 46.15ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1063.39,
            "unit": "ms",
            "extra": "min 1059.17ms, stddev 5.0ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1065.66,
            "unit": "ms",
            "extra": "min 1062.09ms, stddev 4.29ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1176.55,
            "unit": "ms",
            "extra": "min 1167.38ms, stddev 4.37ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1054.18,
            "unit": "ms",
            "extra": "min 1044.94ms, stddev 4.6ms"
          },
          {
            "name": "whale/asset_search",
            "value": 46.7,
            "unit": "ms",
            "extra": "min 45.07ms, stddev 0.84ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.65,
            "unit": "ms",
            "extra": "min 2.58ms, stddev 0.24ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.21,
            "unit": "ms",
            "extra": "min 2.11ms, stddev 0.19ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1666.03,
            "unit": "ms",
            "extra": "min 1655.17ms, stddev 9.62ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1832.88,
            "unit": "ms",
            "extra": "min 1817.71ms, stddev 11.07ms"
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
        "date": 1789887372691,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1689.7,
            "unit": "ms",
            "extra": "min 1671.33ms, stddev 1321.97ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1195.27,
            "unit": "ms",
            "extra": "min 1065.81ms, stddev 382.82ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.9,
            "unit": "ms",
            "extra": "min 4.78ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 33.42,
            "unit": "ms",
            "extra": "min 33.07ms, stddev 1.04ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.91,
            "unit": "ms",
            "extra": "min 1.84ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.58,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.82,
            "unit": "ms",
            "extra": "min 85.95ms, stddev 2.62ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 61.22,
            "unit": "ms",
            "extra": "min 60.44ms, stddev 0.84ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1587.9,
            "unit": "ms",
            "extra": "min 1583.51ms, stddev 66.56ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1176.77,
            "unit": "ms",
            "extra": "min 1114.39ms, stddev 196.27ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 892.71,
            "unit": "ms",
            "extra": "min 890.38ms, stddev 1.5ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 893.65,
            "unit": "ms",
            "extra": "min 890.97ms, stddev 1.74ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 976.25,
            "unit": "ms",
            "extra": "min 974.83ms, stddev 2.0ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 879.66,
            "unit": "ms",
            "extra": "min 878.42ms, stddev 1.24ms"
          },
          {
            "name": "whale/asset_search",
            "value": 33.64,
            "unit": "ms",
            "extra": "min 32.75ms, stddev 0.97ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.8ms, stddev 0.05ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.63,
            "unit": "ms",
            "extra": "min 1.53ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1334.08,
            "unit": "ms",
            "extra": "min 1327.85ms, stddev 9.22ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1543.43,
            "unit": "ms",
            "extra": "min 1509.89ms, stddev 137.15ms"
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
        "date": 1789974242306,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2156.19,
            "unit": "ms",
            "extra": "min 2109.77ms, stddev 1655.87ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1433.42,
            "unit": "ms",
            "extra": "min 1377.42ms, stddev 423.76ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.99,
            "unit": "ms",
            "extra": "min 6.82ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 44.9,
            "unit": "ms",
            "extra": "min 41.81ms, stddev 1.48ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.7,
            "unit": "ms",
            "extra": "min 2.55ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.25,
            "unit": "ms",
            "extra": "min 2.1ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 131.4,
            "unit": "ms",
            "extra": "min 127.42ms, stddev 2.77ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.36,
            "unit": "ms",
            "extra": "min 86.86ms, stddev 1.81ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2103.03,
            "unit": "ms",
            "extra": "min 2053.88ms, stddev 31.53ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1499.84,
            "unit": "ms",
            "extra": "min 1486.46ms, stddev 9.46ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1050.75,
            "unit": "ms",
            "extra": "min 1042.37ms, stddev 5.1ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1050.52,
            "unit": "ms",
            "extra": "min 1044.13ms, stddev 4.65ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1158.42,
            "unit": "ms",
            "extra": "min 1157.3ms, stddev 8.62ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1036.94,
            "unit": "ms",
            "extra": "min 1030.37ms, stddev 4.47ms"
          },
          {
            "name": "whale/asset_search",
            "value": 43.5,
            "unit": "ms",
            "extra": "min 41.07ms, stddev 1.72ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.61,
            "unit": "ms",
            "extra": "min 2.48ms, stddev 0.17ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.14ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1639.55,
            "unit": "ms",
            "extra": "min 1630.02ms, stddev 5.38ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1794.65,
            "unit": "ms",
            "extra": "min 1782.69ms, stddev 6.31ms"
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
        "date": 1790059643639,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1277.27,
            "unit": "ms",
            "extra": "min 1209.58ms, stddev 982.44ms"
          },
          {
            "name": "small/user_unlock",
            "value": 750.2,
            "unit": "ms",
            "extra": "min 741.69ms, stddev 317.99ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.52,
            "unit": "ms",
            "extra": "min 3.34ms, stddev 0.12ms"
          },
          {
            "name": "small/asset_search",
            "value": 24.08,
            "unit": "ms",
            "extra": "min 23.39ms, stddev 1.01ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.32,
            "unit": "ms",
            "extra": "min 1.23ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.05,
            "unit": "ms",
            "extra": "min 0.98ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 59,
            "unit": "ms",
            "extra": "min 57.7ms, stddev 2.77ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 43.86,
            "unit": "ms",
            "extra": "min 40.91ms, stddev 14.58ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1329.31,
            "unit": "ms",
            "extra": "min 1225.15ms, stddev 323.7ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 841.31,
            "unit": "ms",
            "extra": "min 746.6ms, stddev 83.91ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 596,
            "unit": "ms",
            "extra": "min 589.14ms, stddev 6.18ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 596.15,
            "unit": "ms",
            "extra": "min 590.42ms, stddev 3.13ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 654.6,
            "unit": "ms",
            "extra": "min 651.63ms, stddev 1.85ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 591.32,
            "unit": "ms",
            "extra": "min 580.73ms, stddev 5.04ms"
          },
          {
            "name": "whale/asset_search",
            "value": 24.92,
            "unit": "ms",
            "extra": "min 23.54ms, stddev 2.34ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.44,
            "unit": "ms",
            "extra": "min 1.26ms, stddev 0.13ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.15,
            "unit": "ms",
            "extra": "min 1.01ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 894.19,
            "unit": "ms",
            "extra": "min 879.68ms, stddev 27.38ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1126.25,
            "unit": "ms",
            "extra": "min 1040.66ms, stddev 149.16ms"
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
        "date": 1790145515821,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2167.21,
            "unit": "ms",
            "extra": "min 2157.02ms, stddev 1687.9ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1458.68,
            "unit": "ms",
            "extra": "min 1414.81ms, stddev 433.66ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.37,
            "unit": "ms",
            "extra": "min 6.96ms, stddev 0.28ms"
          },
          {
            "name": "small/asset_search",
            "value": 45.51,
            "unit": "ms",
            "extra": "min 43.65ms, stddev 0.86ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.79,
            "unit": "ms",
            "extra": "min 2.61ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 2.13ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 132.37,
            "unit": "ms",
            "extra": "min 131.69ms, stddev 1.98ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.47,
            "unit": "ms",
            "extra": "min 86.1ms, stddev 1.89ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2104.96,
            "unit": "ms",
            "extra": "min 2053.07ms, stddev 57.12ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1477.39,
            "unit": "ms",
            "extra": "min 1463.99ms, stddev 26.62ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1056.46,
            "unit": "ms",
            "extra": "min 1054.42ms, stddev 7.04ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1058.13,
            "unit": "ms",
            "extra": "min 1050.47ms, stddev 8.38ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1163.04,
            "unit": "ms",
            "extra": "min 1159.52ms, stddev 9.02ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1044.46,
            "unit": "ms",
            "extra": "min 1036.86ms, stddev 7.91ms"
          },
          {
            "name": "whale/asset_search",
            "value": 46.01,
            "unit": "ms",
            "extra": "min 43.43ms, stddev 1.83ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.67,
            "unit": "ms",
            "extra": "min 2.59ms, stddev 0.22ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.18,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.18ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1646.51,
            "unit": "ms",
            "extra": "min 1638.05ms, stddev 9.41ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1804.39,
            "unit": "ms",
            "extra": "min 1796.44ms, stddev 5.54ms"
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
        "date": 1790232322893,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2156.24,
            "unit": "ms",
            "extra": "min 2105.89ms, stddev 1701.74ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1436.96,
            "unit": "ms",
            "extra": "min 1381.27ms, stddev 431.46ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.79,
            "unit": "ms",
            "extra": "min 6.55ms, stddev 0.32ms"
          },
          {
            "name": "small/asset_search",
            "value": 44.26,
            "unit": "ms",
            "extra": "min 42.33ms, stddev 1.23ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.66,
            "unit": "ms",
            "extra": "min 2.59ms, stddev 0.04ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.25,
            "unit": "ms",
            "extra": "min 2.11ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 129.65,
            "unit": "ms",
            "extra": "min 128.32ms, stddev 1.61ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.11,
            "unit": "ms",
            "extra": "min 86.72ms, stddev 1.14ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2169.11,
            "unit": "ms",
            "extra": "min 2109.77ms, stddev 42.67ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1500.38,
            "unit": "ms",
            "extra": "min 1474.69ms, stddev 24.55ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1057.85,
            "unit": "ms",
            "extra": "min 1054.69ms, stddev 5.76ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1060.51,
            "unit": "ms",
            "extra": "min 1051.31ms, stddev 5.64ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1168.48,
            "unit": "ms",
            "extra": "min 1163.17ms, stddev 5.14ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1045.09,
            "unit": "ms",
            "extra": "min 1040.49ms, stddev 6.84ms"
          },
          {
            "name": "whale/asset_search",
            "value": 45.85,
            "unit": "ms",
            "extra": "min 43.33ms, stddev 1.78ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.7,
            "unit": "ms",
            "extra": "min 2.54ms, stddev 0.33ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.28,
            "unit": "ms",
            "extra": "min 2.17ms, stddev 0.14ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1656.53,
            "unit": "ms",
            "extra": "min 1648.3ms, stddev 4.82ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1807.89,
            "unit": "ms",
            "extra": "min 1803.07ms, stddev 27.19ms"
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
        "date": 1790318067998,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1278,
            "unit": "ms",
            "extra": "min 1175.55ms, stddev 1057.71ms"
          },
          {
            "name": "small/user_unlock",
            "value": 826.34,
            "unit": "ms",
            "extra": "min 813.38ms, stddev 267.95ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.66,
            "unit": "ms",
            "extra": "min 3.34ms, stddev 0.42ms"
          },
          {
            "name": "small/asset_search",
            "value": 24.26,
            "unit": "ms",
            "extra": "min 23.19ms, stddev 2.67ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.41,
            "unit": "ms",
            "extra": "min 1.25ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.12,
            "unit": "ms",
            "extra": "min 1.0ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 59.49,
            "unit": "ms",
            "extra": "min 58.27ms, stddev 3.39ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 41.14,
            "unit": "ms",
            "extra": "min 38.41ms, stddev 1.88ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1227.28,
            "unit": "ms",
            "extra": "min 1173.83ms, stddev 97.74ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 874.17,
            "unit": "ms",
            "extra": "min 862.4ms, stddev 13.94ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 597.15,
            "unit": "ms",
            "extra": "min 585.27ms, stddev 8.58ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 589.58,
            "unit": "ms",
            "extra": "min 582.66ms, stddev 5.04ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 649.5,
            "unit": "ms",
            "extra": "min 640.35ms, stddev 10.5ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 585.44,
            "unit": "ms",
            "extra": "min 576.53ms, stddev 9.91ms"
          },
          {
            "name": "whale/asset_search",
            "value": 23.64,
            "unit": "ms",
            "extra": "min 23.4ms, stddev 1.17ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.4,
            "unit": "ms",
            "extra": "min 1.36ms, stddev 0.15ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.14,
            "unit": "ms",
            "extra": "min 1.11ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 872.61,
            "unit": "ms",
            "extra": "min 864.17ms, stddev 15.6ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 982.46,
            "unit": "ms",
            "extra": "min 966.78ms, stddev 21.49ms"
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
        "date": 1790404776810,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2048.26,
            "unit": "ms",
            "extra": "min 2028.23ms, stddev 1628.59ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1398.78,
            "unit": "ms",
            "extra": "min 1354.58ms, stddev 427.61ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.48,
            "unit": "ms",
            "extra": "min 6.45ms, stddev 0.14ms"
          },
          {
            "name": "small/asset_search",
            "value": 41.29,
            "unit": "ms",
            "extra": "min 40.28ms, stddev 0.67ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.52,
            "unit": "ms",
            "extra": "min 2.48ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 125.27,
            "unit": "ms",
            "extra": "min 124.45ms, stddev 0.8ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.44,
            "unit": "ms",
            "extra": "min 84.26ms, stddev 0.8ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2047.5,
            "unit": "ms",
            "extra": "min 1999.22ms, stddev 36.67ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1444.43,
            "unit": "ms",
            "extra": "min 1425.04ms, stddev 24.89ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1045.35,
            "unit": "ms",
            "extra": "min 1042.32ms, stddev 2.08ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1046.15,
            "unit": "ms",
            "extra": "min 1043.44ms, stddev 1.82ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1156.23,
            "unit": "ms",
            "extra": "min 1151.4ms, stddev 3.27ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1033.03,
            "unit": "ms",
            "extra": "min 1027.86ms, stddev 3.5ms"
          },
          {
            "name": "whale/asset_search",
            "value": 40.84,
            "unit": "ms",
            "extra": "min 40.53ms, stddev 0.35ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.56,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1630.51,
            "unit": "ms",
            "extra": "min 1628.1ms, stddev 8.73ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1765.71,
            "unit": "ms",
            "extra": "min 1759.86ms, stddev 6.25ms"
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
        "date": 1790492639720,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1281.99,
            "unit": "ms",
            "extra": "min 1174.51ms, stddev 1154.12ms"
          },
          {
            "name": "small/user_unlock",
            "value": 837.88,
            "unit": "ms",
            "extra": "min 809.1ms, stddev 502.59ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.72,
            "unit": "ms",
            "extra": "min 3.35ms, stddev 0.28ms"
          },
          {
            "name": "small/asset_search",
            "value": 24.99,
            "unit": "ms",
            "extra": "min 24.31ms, stddev 0.97ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.35,
            "unit": "ms",
            "extra": "min 1.31ms, stddev 0.19ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.06,
            "unit": "ms",
            "extra": "min 1.03ms, stddev 0.11ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 60.76,
            "unit": "ms",
            "extra": "min 57.67ms, stddev 2.8ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 40.11,
            "unit": "ms",
            "extra": "min 39.7ms, stddev 1.43ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1281.03,
            "unit": "ms",
            "extra": "min 1225.94ms, stddev 85.36ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 913.37,
            "unit": "ms",
            "extra": "min 893.71ms, stddev 24.43ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 619.78,
            "unit": "ms",
            "extra": "min 591.21ms, stddev 15.56ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 616.6,
            "unit": "ms",
            "extra": "min 603.34ms, stddev 7.58ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 682.86,
            "unit": "ms",
            "extra": "min 657.56ms, stddev 12.07ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 605.37,
            "unit": "ms",
            "extra": "min 582.57ms, stddev 11.13ms"
          },
          {
            "name": "whale/asset_search",
            "value": 28.31,
            "unit": "ms",
            "extra": "min 23.16ms, stddev 3.57ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.49,
            "unit": "ms",
            "extra": "min 1.24ms, stddev 0.31ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.19,
            "unit": "ms",
            "extra": "min 0.98ms, stddev 0.16ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 918.85,
            "unit": "ms",
            "extra": "min 877.45ms, stddev 29.17ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1054.86,
            "unit": "ms",
            "extra": "min 996.52ms, stddev 30.6ms"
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
        "date": 1790580778726,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2048.11,
            "unit": "ms",
            "extra": "min 1997.1ms, stddev 1625.83ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1382.51,
            "unit": "ms",
            "extra": "min 1350.8ms, stddev 409.05ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.45,
            "unit": "ms",
            "extra": "min 6.34ms, stddev 0.14ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.57,
            "unit": "ms",
            "extra": "min 40.35ms, stddev 0.54ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.47,
            "unit": "ms",
            "extra": "min 2.42ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.8,
            "unit": "ms",
            "extra": "min 122.43ms, stddev 2.05ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 83.95,
            "unit": "ms",
            "extra": "min 83.34ms, stddev 1.69ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1998.25,
            "unit": "ms",
            "extra": "min 1996.52ms, stddev 24.32ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1451.34,
            "unit": "ms",
            "extra": "min 1409.87ms, stddev 23.82ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1036.99,
            "unit": "ms",
            "extra": "min 1036.12ms, stddev 4.37ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1040.28,
            "unit": "ms",
            "extra": "min 1038.09ms, stddev 1.18ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1145.82,
            "unit": "ms",
            "extra": "min 1144.2ms, stddev 2.58ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1025.5,
            "unit": "ms",
            "extra": "min 1021.45ms, stddev 1.89ms"
          },
          {
            "name": "whale/asset_search",
            "value": 40.48,
            "unit": "ms",
            "extra": "min 40.37ms, stddev 0.7ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.4ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1625.46,
            "unit": "ms",
            "extra": "min 1616.9ms, stddev 6.64ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1762.47,
            "unit": "ms",
            "extra": "min 1755.8ms, stddev 5.0ms"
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
        "date": 1790667058820,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2102.72,
            "unit": "ms",
            "extra": "min 2054.25ms, stddev 1632.82ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1401.73,
            "unit": "ms",
            "extra": "min 1368.73ms, stddev 420.94ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.54,
            "unit": "ms",
            "extra": "min 6.45ms, stddev 0.18ms"
          },
          {
            "name": "small/asset_search",
            "value": 43.23,
            "unit": "ms",
            "extra": "min 42.18ms, stddev 1.54ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.59,
            "unit": "ms",
            "extra": "min 2.47ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 2.08ms, stddev 0.32ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.94,
            "unit": "ms",
            "extra": "min 126.17ms, stddev 8.36ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.39,
            "unit": "ms",
            "extra": "min 85.69ms, stddev 0.67ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2052.58,
            "unit": "ms",
            "extra": "min 2052.39ms, stddev 24.35ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1478.89,
            "unit": "ms",
            "extra": "min 1433.77ms, stddev 25.54ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1053.85,
            "unit": "ms",
            "extra": "min 1049.83ms, stddev 4.23ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1054.68,
            "unit": "ms",
            "extra": "min 1053.16ms, stddev 2.84ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1162.26,
            "unit": "ms",
            "extra": "min 1161.14ms, stddev 3.6ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1038.51,
            "unit": "ms",
            "extra": "min 1036.58ms, stddev 4.03ms"
          },
          {
            "name": "whale/asset_search",
            "value": 42.59,
            "unit": "ms",
            "extra": "min 41.82ms, stddev 0.9ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.65,
            "unit": "ms",
            "extra": "min 2.54ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.24,
            "unit": "ms",
            "extra": "min 2.17ms, stddev 0.04ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1642.33,
            "unit": "ms",
            "extra": "min 1636.57ms, stddev 6.83ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 1791.76,
            "unit": "ms",
            "extra": "min 1781.84ms, stddev 12.18ms"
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
        "date": 1790752769141,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2220.57,
            "unit": "ms",
            "extra": "min 2157.87ms, stddev 1670.57ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1408.36,
            "unit": "ms",
            "extra": "min 1384.78ms, stddev 435.44ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.45,
            "unit": "ms",
            "extra": "min 6.77ms, stddev 0.48ms"
          },
          {
            "name": "small/asset_search",
            "value": 46.26,
            "unit": "ms",
            "extra": "min 43.95ms, stddev 1.29ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.84,
            "unit": "ms",
            "extra": "min 2.58ms, stddev 0.19ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.28,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.16ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 133.96,
            "unit": "ms",
            "extra": "min 129.0ms, stddev 3.73ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 89.19,
            "unit": "ms",
            "extra": "min 87.19ms, stddev 1.93ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2266,
            "unit": "ms",
            "extra": "min 2218.58ms, stddev 40.14ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1541.31,
            "unit": "ms",
            "extra": "min 1525.52ms, stddev 9.96ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1075.86,
            "unit": "ms",
            "extra": "min 1071.98ms, stddev 2.89ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1080.19,
            "unit": "ms",
            "extra": "min 1071.22ms, stddev 5.05ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1188.12,
            "unit": "ms",
            "extra": "min 1185.92ms, stddev 2.71ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1065.27,
            "unit": "ms",
            "extra": "min 1060.98ms, stddev 2.73ms"
          },
          {
            "name": "whale/asset_search",
            "value": 47.75,
            "unit": "ms",
            "extra": "min 45.39ms, stddev 1.28ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.95,
            "unit": "ms",
            "extra": "min 2.55ms, stddev 0.22ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 2.25ms, stddev 0.14ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1676.03,
            "unit": "ms",
            "extra": "min 1657.82ms, stddev 11.2ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 835.09,
            "unit": "ms",
            "extra": "min 822.2ms, stddev 7.24ms"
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
        "date": 1790840953377,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1930.15,
            "unit": "ms",
            "extra": "min 1898.64ms, stddev 1530.45ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1470.49,
            "unit": "ms",
            "extra": "min 1320.77ms, stddev 355.07ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.57,
            "unit": "ms",
            "extra": "min 6.21ms, stddev 0.32ms"
          },
          {
            "name": "small/asset_search",
            "value": 41.81,
            "unit": "ms",
            "extra": "min 41.48ms, stddev 0.8ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.48,
            "unit": "ms",
            "extra": "min 2.38ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 111.95,
            "unit": "ms",
            "extra": "min 111.8ms, stddev 0.43ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 75.09,
            "unit": "ms",
            "extra": "min 73.18ms, stddev 1.93ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1895.57,
            "unit": "ms",
            "extra": "min 1845.36ms, stddev 54.47ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1406.57,
            "unit": "ms",
            "extra": "min 1377.38ms, stddev 56.47ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1062.58,
            "unit": "ms",
            "extra": "min 1061.06ms, stddev 1.53ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1065.45,
            "unit": "ms",
            "extra": "min 1062.34ms, stddev 1.95ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1171.89,
            "unit": "ms",
            "extra": "min 1170.79ms, stddev 1.33ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1053.12,
            "unit": "ms",
            "extra": "min 1052.05ms, stddev 2.82ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.72,
            "unit": "ms",
            "extra": "min 41.48ms, stddev 1.07ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.43,
            "unit": "ms",
            "extra": "min 2.34ms, stddev 0.24ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.82ms, stddev 0.11ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1630.2,
            "unit": "ms",
            "extra": "min 1628.22ms, stddev 1.91ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 729.64,
            "unit": "ms",
            "extra": "min 725.82ms, stddev 2.34ms"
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
        "date": 1790926321752,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2144.82,
            "unit": "ms",
            "extra": "min 2105.35ms, stddev 1690.33ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1427.69,
            "unit": "ms",
            "extra": "min 1385.92ms, stddev 423.28ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.86,
            "unit": "ms",
            "extra": "min 6.56ms, stddev 0.21ms"
          },
          {
            "name": "small/asset_search",
            "value": 45.01,
            "unit": "ms",
            "extra": "min 42.83ms, stddev 1.01ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.7,
            "unit": "ms",
            "extra": "min 2.59ms, stddev 0.12ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.28,
            "unit": "ms",
            "extra": "min 2.14ms, stddev 0.2ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 131.08,
            "unit": "ms",
            "extra": "min 127.39ms, stddev 2.41ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.11,
            "unit": "ms",
            "extra": "min 86.06ms, stddev 2.82ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2159.1,
            "unit": "ms",
            "extra": "min 2105.92ms, stddev 23.67ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1489.79,
            "unit": "ms",
            "extra": "min 1445.81ms, stddev 23.58ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1049.31,
            "unit": "ms",
            "extra": "min 1044.82ms, stddev 6.63ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1052.71,
            "unit": "ms",
            "extra": "min 1049.8ms, stddev 5.1ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1161.43,
            "unit": "ms",
            "extra": "min 1158.23ms, stddev 4.63ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1036.77,
            "unit": "ms",
            "extra": "min 1033.43ms, stddev 3.22ms"
          },
          {
            "name": "whale/asset_search",
            "value": 43.93,
            "unit": "ms",
            "extra": "min 42.98ms, stddev 1.28ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.69,
            "unit": "ms",
            "extra": "min 2.6ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.3,
            "unit": "ms",
            "extra": "min 2.18ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1655.11,
            "unit": "ms",
            "extra": "min 1648.01ms, stddev 4.16ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 806.99,
            "unit": "ms",
            "extra": "min 804.02ms, stddev 8.37ms"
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
        "date": 1791010984653,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1278.51,
            "unit": "ms",
            "extra": "min 1205.57ms, stddev 1061.48ms"
          },
          {
            "name": "small/user_unlock",
            "value": 828.3,
            "unit": "ms",
            "extra": "min 758.65ms, stddev 302.82ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.77,
            "unit": "ms",
            "extra": "min 3.4ms, stddev 0.3ms"
          },
          {
            "name": "small/asset_search",
            "value": 25.67,
            "unit": "ms",
            "extra": "min 24.21ms, stddev 0.9ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.54,
            "unit": "ms",
            "extra": "min 1.36ms, stddev 0.16ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.2,
            "unit": "ms",
            "extra": "min 1.04ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 62.95,
            "unit": "ms",
            "extra": "min 59.41ms, stddev 2.29ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 41.94,
            "unit": "ms",
            "extra": "min 39.85ms, stddev 2.61ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1224.83,
            "unit": "ms",
            "extra": "min 1174.59ms, stddev 28.02ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 842.01,
            "unit": "ms",
            "extra": "min 814.63ms, stddev 13.32ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 588.28,
            "unit": "ms",
            "extra": "min 586.83ms, stddev 3.15ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 588.48,
            "unit": "ms",
            "extra": "min 587.27ms, stddev 3.14ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 649.83,
            "unit": "ms",
            "extra": "min 648.44ms, stddev 1.06ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 581.32,
            "unit": "ms",
            "extra": "min 579.9ms, stddev 3.35ms"
          },
          {
            "name": "whale/asset_search",
            "value": 24.24,
            "unit": "ms",
            "extra": "min 23.99ms, stddev 0.48ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.42,
            "unit": "ms",
            "extra": "min 1.28ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.14,
            "unit": "ms",
            "extra": "min 1.02ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 876.77,
            "unit": "ms",
            "extra": "min 871.62ms, stddev 3.46ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 418.45,
            "unit": "ms",
            "extra": "min 417.91ms, stddev 4.07ms"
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
        "date": 1791098713890,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1790.34,
            "unit": "ms",
            "extra": "min 1670.22ms, stddev 1441.2ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1223.48,
            "unit": "ms",
            "extra": "min 1114.02ms, stddev 382.78ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.39,
            "unit": "ms",
            "extra": "min 4.91ms, stddev 0.53ms"
          },
          {
            "name": "small/asset_search",
            "value": 36.5,
            "unit": "ms",
            "extra": "min 34.69ms, stddev 1.25ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.66,
            "unit": "ms",
            "extra": "min 1.55ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 93.31,
            "unit": "ms",
            "extra": "min 89.16ms, stddev 2.58ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 62.91,
            "unit": "ms",
            "extra": "min 60.59ms, stddev 39.64ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1636.53,
            "unit": "ms",
            "extra": "min 1636.3ms, stddev 46.9ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1165.49,
            "unit": "ms",
            "extra": "min 1124.39ms, stddev 75.88ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 892.17,
            "unit": "ms",
            "extra": "min 885.88ms, stddev 3.37ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 892.73,
            "unit": "ms",
            "extra": "min 885.67ms, stddev 5.72ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 972.92,
            "unit": "ms",
            "extra": "min 968.61ms, stddev 5.46ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 879.05,
            "unit": "ms",
            "extra": "min 873.87ms, stddev 3.04ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.4,
            "unit": "ms",
            "extra": "min 33.99ms, stddev 1.06ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.69,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1342.83,
            "unit": "ms",
            "extra": "min 1330.66ms, stddev 7.17ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 678.37,
            "unit": "ms",
            "extra": "min 655.57ms, stddev 25.27ms"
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
        "date": 1791185988738,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2103.04,
            "unit": "ms",
            "extra": "min 2053.07ms, stddev 1663.11ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1410.13,
            "unit": "ms",
            "extra": "min 1392.31ms, stddev 412.61ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.5,
            "unit": "ms",
            "extra": "min 6.32ms, stddev 0.32ms"
          },
          {
            "name": "small/asset_search",
            "value": 41.8,
            "unit": "ms",
            "extra": "min 40.75ms, stddev 1.27ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.45,
            "unit": "ms",
            "extra": "min 2.44ms, stddev 0.14ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.11ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.71,
            "unit": "ms",
            "extra": "min 124.62ms, stddev 2.7ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 84.84,
            "unit": "ms",
            "extra": "min 83.82ms, stddev 1.51ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2061.99,
            "unit": "ms",
            "extra": "min 2052.35ms, stddev 26.01ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1469.8,
            "unit": "ms",
            "extra": "min 1430.38ms, stddev 23.71ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1042.24,
            "unit": "ms",
            "extra": "min 1037.35ms, stddev 4.22ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1045.27,
            "unit": "ms",
            "extra": "min 1039.75ms, stddev 3.39ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1157.41,
            "unit": "ms",
            "extra": "min 1152.48ms, stddev 2.81ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1035.34,
            "unit": "ms",
            "extra": "min 1029.71ms, stddev 3.33ms"
          },
          {
            "name": "whale/asset_search",
            "value": 42.4,
            "unit": "ms",
            "extra": "min 40.58ms, stddev 1.34ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.43,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.04ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1648.28,
            "unit": "ms",
            "extra": "min 1634.11ms, stddev 8.77ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 801.92,
            "unit": "ms",
            "extra": "min 792.75ms, stddev 6.25ms"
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
        "date": 1791273940512,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2052.35,
            "unit": "ms",
            "extra": "min 2050.67ms, stddev 1658.17ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1411.17,
            "unit": "ms",
            "extra": "min 1360.93ms, stddev 421.61ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.51,
            "unit": "ms",
            "extra": "min 6.34ms, stddev 0.35ms"
          },
          {
            "name": "small/asset_search",
            "value": 42.77,
            "unit": "ms",
            "extra": "min 41.18ms, stddev 1.79ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.6,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.16ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.18,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.29,
            "unit": "ms",
            "extra": "min 124.86ms, stddev 2.01ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.59,
            "unit": "ms",
            "extra": "min 84.03ms, stddev 1.31ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2053.45,
            "unit": "ms",
            "extra": "min 2051.1ms, stddev 2.26ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1474.42,
            "unit": "ms",
            "extra": "min 1430.33ms, stddev 24.32ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1091.5,
            "unit": "ms",
            "extra": "min 1089.37ms, stddev 2.09ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1094.2,
            "unit": "ms",
            "extra": "min 1090.63ms, stddev 1.8ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1206.42,
            "unit": "ms",
            "extra": "min 1203.4ms, stddev 2.2ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1082.12,
            "unit": "ms",
            "extra": "min 1078.89ms, stddev 4.46ms"
          },
          {
            "name": "whale/asset_search",
            "value": 42.5,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.39ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.59,
            "unit": "ms",
            "extra": "min 2.38ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.22,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.12ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1700.04,
            "unit": "ms",
            "extra": "min 1685.93ms, stddev 8.74ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 814.09,
            "unit": "ms",
            "extra": "min 807.14ms, stddev 6.89ms"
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
        "date": 1791359022026,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1672.73,
            "unit": "ms",
            "extra": "min 1585.89ms, stddev 1322.84ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1166.83,
            "unit": "ms",
            "extra": "min 1055.04ms, stddev 333.34ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.94,
            "unit": "ms",
            "extra": "min 4.9ms, stddev 0.11ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.5,
            "unit": "ms",
            "extra": "min 33.45ms, stddev 0.73ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.03ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.58ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 87.8,
            "unit": "ms",
            "extra": "min 85.91ms, stddev 3.85ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 60.12,
            "unit": "ms",
            "extra": "min 58.8ms, stddev 59.31ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1645.18,
            "unit": "ms",
            "extra": "min 1637.93ms, stddev 21.2ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1169.79,
            "unit": "ms",
            "extra": "min 1148.66ms, stddev 57.89ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 889.07,
            "unit": "ms",
            "extra": "min 881.9ms, stddev 4.64ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 891.86,
            "unit": "ms",
            "extra": "min 889.35ms, stddev 3.02ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 976.12,
            "unit": "ms",
            "extra": "min 972.6ms, stddev 1.72ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 880.54,
            "unit": "ms",
            "extra": "min 878.06ms, stddev 1.89ms"
          },
          {
            "name": "whale/asset_search",
            "value": 34.38,
            "unit": "ms",
            "extra": "min 32.53ms, stddev 1.08ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.9,
            "unit": "ms",
            "extra": "min 1.84ms, stddev 0.04ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.53ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1342.23,
            "unit": "ms",
            "extra": "min 1339.1ms, stddev 12.61ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 656.13,
            "unit": "ms",
            "extra": "min 647.81ms, stddev 27.38ms"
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
        "date": 1791446447318,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1735.47,
            "unit": "ms",
            "extra": "min 1682.85ms, stddev 1479.81ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1246.16,
            "unit": "ms",
            "extra": "min 1202.17ms, stddev 378.8ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.81,
            "unit": "ms",
            "extra": "min 5.77ms, stddev 0.33ms"
          },
          {
            "name": "small/asset_search",
            "value": 38.31,
            "unit": "ms",
            "extra": "min 37.61ms, stddev 0.67ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.44,
            "unit": "ms",
            "extra": "min 2.25ms, stddev 0.13ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 101.22,
            "unit": "ms",
            "extra": "min 96.63ms, stddev 17.1ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 66.61,
            "unit": "ms",
            "extra": "min 65.72ms, stddev 76.12ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1688.5,
            "unit": "ms",
            "extra": "min 1661.61ms, stddev 32.64ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1263.55,
            "unit": "ms",
            "extra": "min 1259.35ms, stddev 23.82ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1007.05,
            "unit": "ms",
            "extra": "min 1001.36ms, stddev 4.49ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1003.37,
            "unit": "ms",
            "extra": "min 1002.9ms, stddev 2.33ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1108.25,
            "unit": "ms",
            "extra": "min 1104.25ms, stddev 3.64ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 995.06,
            "unit": "ms",
            "extra": "min 988.19ms, stddev 4.4ms"
          },
          {
            "name": "whale/asset_search",
            "value": 37.97,
            "unit": "ms",
            "extra": "min 37.72ms, stddev 0.15ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.47,
            "unit": "ms",
            "extra": "min 2.29ms, stddev 0.1ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.82ms, stddev 0.1ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1512.01,
            "unit": "ms",
            "extra": "min 1504.76ms, stddev 4.26ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 707.2,
            "unit": "ms",
            "extra": "min 703.87ms, stddev 2.79ms"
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
        "date": 1791532764976,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2478.93,
            "unit": "ms",
            "extra": "min 2320.94ms, stddev 1737.36ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1567.87,
            "unit": "ms",
            "extra": "min 1493.1ms, stddev 411.32ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.67,
            "unit": "ms",
            "extra": "min 6.9ms, stddev 1.43ms"
          },
          {
            "name": "small/asset_search",
            "value": 52.1,
            "unit": "ms",
            "extra": "min 48.22ms, stddev 2.61ms"
          },
          {
            "name": "small/manual_balances",
            "value": 3.01,
            "unit": "ms",
            "extra": "min 2.92ms, stddev 0.16ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.44,
            "unit": "ms",
            "extra": "min 2.38ms, stddev 0.2ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 139.15,
            "unit": "ms",
            "extra": "min 136.88ms, stddev 2.22ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 92.81,
            "unit": "ms",
            "extra": "min 91.43ms, stddev 3.26ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2158.03,
            "unit": "ms",
            "extra": "min 2104.4ms, stddev 64.11ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1483.03,
            "unit": "ms",
            "extra": "min 1423.67ms, stddev 65.84ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1062.29,
            "unit": "ms",
            "extra": "min 1046.59ms, stddev 11.07ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1056.23,
            "unit": "ms",
            "extra": "min 1050.05ms, stddev 11.16ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1168.19,
            "unit": "ms",
            "extra": "min 1154.63ms, stddev 13.85ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1042.03,
            "unit": "ms",
            "extra": "min 1037.63ms, stddev 12.61ms"
          },
          {
            "name": "whale/asset_search",
            "value": 46.49,
            "unit": "ms",
            "extra": "min 42.1ms, stddev 2.61ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.74,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.14ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.24,
            "unit": "ms",
            "extra": "min 2.2ms, stddev 0.04ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1656.28,
            "unit": "ms",
            "extra": "min 1645.17ms, stddev 18.9ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 806.7,
            "unit": "ms",
            "extra": "min 799.51ms, stddev 13.98ms"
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
        "date": 1791618284867,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1737.06,
            "unit": "ms",
            "extra": "min 1698.59ms, stddev 1487.61ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1250.62,
            "unit": "ms",
            "extra": "min 1210.84ms, stddev 368.75ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.86,
            "unit": "ms",
            "extra": "min 5.8ms, stddev 0.08ms"
          },
          {
            "name": "small/asset_search",
            "value": 38.05,
            "unit": "ms",
            "extra": "min 37.9ms, stddev 0.1ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.27ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 98.8,
            "unit": "ms",
            "extra": "min 97.67ms, stddev 18.28ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 65.99,
            "unit": "ms",
            "extra": "min 64.81ms, stddev 15.52ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1738.53,
            "unit": "ms",
            "extra": "min 1689.62ms, stddev 26.3ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1309.77,
            "unit": "ms",
            "extra": "min 1267.43ms, stddev 21.44ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1022.61,
            "unit": "ms",
            "extra": "min 1017.6ms, stddev 3.48ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1021.56,
            "unit": "ms",
            "extra": "min 1017.95ms, stddev 3.58ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1124.14,
            "unit": "ms",
            "extra": "min 1121.36ms, stddev 2.29ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1009.97,
            "unit": "ms",
            "extra": "min 1005.42ms, stddev 3.29ms"
          },
          {
            "name": "whale/asset_search",
            "value": 38.95,
            "unit": "ms",
            "extra": "min 38.51ms, stddev 0.33ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.39,
            "unit": "ms",
            "extra": "min 2.3ms, stddev 0.09ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1537.03,
            "unit": "ms",
            "extra": "min 1531.71ms, stddev 4.0ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 726.73,
            "unit": "ms",
            "extra": "min 718.83ms, stddev 4.09ms"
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
        "date": 1791704982089,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1700.87,
            "unit": "ms",
            "extra": "min 1639.32ms, stddev 1371.53ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1188.83,
            "unit": "ms",
            "extra": "min 1118.92ms, stddev 346.86ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.37,
            "unit": "ms",
            "extra": "min 4.82ms, stddev 0.37ms"
          },
          {
            "name": "small/asset_search",
            "value": 35.05,
            "unit": "ms",
            "extra": "min 34.46ms, stddev 0.93ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.86ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.52ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 87.13,
            "unit": "ms",
            "extra": "min 86.86ms, stddev 19.93ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 59.98,
            "unit": "ms",
            "extra": "min 59.35ms, stddev 8.95ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1688.81,
            "unit": "ms",
            "extra": "min 1638.66ms, stddev 64.37ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1164.69,
            "unit": "ms",
            "extra": "min 1113.57ms, stddev 26.5ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 889.92,
            "unit": "ms",
            "extra": "min 887.38ms, stddev 2.0ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 894.2,
            "unit": "ms",
            "extra": "min 891.1ms, stddev 1.92ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 974.92,
            "unit": "ms",
            "extra": "min 973.91ms, stddev 1.67ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 879.65,
            "unit": "ms",
            "extra": "min 876.64ms, stddev 2.94ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.9,
            "unit": "ms",
            "extra": "min 34.14ms, stddev 1.16ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.09ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.67,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1345.88,
            "unit": "ms",
            "extra": "min 1341.96ms, stddev 5.53ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 680.56,
            "unit": "ms",
            "extra": "min 652.92ms, stddev 55.86ms"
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
        "date": 1791791780024,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1227.1,
            "unit": "ms",
            "extra": "min 1225.2ms, stddev 1040.12ms"
          },
          {
            "name": "small/user_unlock",
            "value": 888.82,
            "unit": "ms",
            "extra": "min 861.0ms, stddev 282.06ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.62,
            "unit": "ms",
            "extra": "min 3.52ms, stddev 0.14ms"
          },
          {
            "name": "small/asset_search",
            "value": 25.25,
            "unit": "ms",
            "extra": "min 23.64ms, stddev 0.8ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.43,
            "unit": "ms",
            "extra": "min 1.35ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.16,
            "unit": "ms",
            "extra": "min 1.07ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 61.83,
            "unit": "ms",
            "extra": "min 60.54ms, stddev 1.49ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 41.29,
            "unit": "ms",
            "extra": "min 39.49ms, stddev 1.64ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1279.55,
            "unit": "ms",
            "extra": "min 1278.28ms, stddev 46.42ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 898.26,
            "unit": "ms",
            "extra": "min 846.23ms, stddev 28.97ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 617.19,
            "unit": "ms",
            "extra": "min 605.07ms, stddev 9.8ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 612.53,
            "unit": "ms",
            "extra": "min 606.19ms, stddev 11.32ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 670.85,
            "unit": "ms",
            "extra": "min 663.89ms, stddev 12.63ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 603.95,
            "unit": "ms",
            "extra": "min 586.71ms, stddev 10.47ms"
          },
          {
            "name": "whale/asset_search",
            "value": 26.26,
            "unit": "ms",
            "extra": "min 25.19ms, stddev 0.5ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.5,
            "unit": "ms",
            "extra": "min 1.42ms, stddev 0.16ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.18,
            "unit": "ms",
            "extra": "min 1.13ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 917.6,
            "unit": "ms",
            "extra": "min 906.49ms, stddev 12.68ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 438.86,
            "unit": "ms",
            "extra": "min 437.0ms, stddev 9.63ms"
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
        "date": 1791879619637,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1325.63,
            "unit": "ms",
            "extra": "min 1284.35ms, stddev 1208.53ms"
          },
          {
            "name": "small/user_unlock",
            "value": 881.05,
            "unit": "ms",
            "extra": "min 808.72ms, stddev 294.12ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.76,
            "unit": "ms",
            "extra": "min 3.51ms, stddev 1.82ms"
          },
          {
            "name": "small/asset_search",
            "value": 27.1,
            "unit": "ms",
            "extra": "min 25.36ms, stddev 2.34ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.5,
            "unit": "ms",
            "extra": "min 1.45ms, stddev 0.12ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.21,
            "unit": "ms",
            "extra": "min 1.14ms, stddev 0.06ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 65.33,
            "unit": "ms",
            "extra": "min 60.73ms, stddev 3.68ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 45.43,
            "unit": "ms",
            "extra": "min 38.76ms, stddev 16.23ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1329.17,
            "unit": "ms",
            "extra": "min 1227.13ms, stddev 107.93ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 891.32,
            "unit": "ms",
            "extra": "min 884.22ms, stddev 25.36ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 624.71,
            "unit": "ms",
            "extra": "min 606.08ms, stddev 9.48ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 623.96,
            "unit": "ms",
            "extra": "min 601.58ms, stddev 14.84ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 683.15,
            "unit": "ms",
            "extra": "min 657.7ms, stddev 12.81ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 617.87,
            "unit": "ms",
            "extra": "min 598.88ms, stddev 9.02ms"
          },
          {
            "name": "whale/asset_search",
            "value": 32.02,
            "unit": "ms",
            "extra": "min 29.61ms, stddev 1.45ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.22ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.46,
            "unit": "ms",
            "extra": "min 1.32ms, stddev 0.18ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 941.05,
            "unit": "ms",
            "extra": "min 909.98ms, stddev 20.88ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 465.82,
            "unit": "ms",
            "extra": "min 431.43ms, stddev 16.68ms"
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
        "date": 1791960030148,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1226.13,
            "unit": "ms",
            "extra": "min 1174.83ms, stddev 949.7ms"
          },
          {
            "name": "small/user_unlock",
            "value": 830.4,
            "unit": "ms",
            "extra": "min 784.92ms, stddev 259.45ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.61,
            "unit": "ms",
            "extra": "min 3.49ms, stddev 0.08ms"
          },
          {
            "name": "small/asset_search",
            "value": 24.59,
            "unit": "ms",
            "extra": "min 23.13ms, stddev 1.17ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.47,
            "unit": "ms",
            "extra": "min 1.38ms, stddev 0.11ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.19,
            "unit": "ms",
            "extra": "min 1.13ms, stddev 0.05ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 60.71,
            "unit": "ms",
            "extra": "min 57.36ms, stddev 1.9ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 39.61,
            "unit": "ms",
            "extra": "min 37.95ms, stddev 1.18ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1173.69,
            "unit": "ms",
            "extra": "min 1171.84ms, stddev 22.18ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 844.65,
            "unit": "ms",
            "extra": "min 797.31ms, stddev 35.9ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 612.74,
            "unit": "ms",
            "extra": "min 580.63ms, stddev 20.4ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 603.93,
            "unit": "ms",
            "extra": "min 578.61ms, stddev 24.42ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 674.25,
            "unit": "ms",
            "extra": "min 638.24ms, stddev 20.77ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 612.35,
            "unit": "ms",
            "extra": "min 579.73ms, stddev 16.21ms"
          },
          {
            "name": "whale/asset_search",
            "value": 24.92,
            "unit": "ms",
            "extra": "min 23.99ms, stddev 0.61ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.43,
            "unit": "ms",
            "extra": "min 1.36ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.18,
            "unit": "ms",
            "extra": "min 1.08ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 894,
            "unit": "ms",
            "extra": "min 872.02ms, stddev 18.63ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 439.42,
            "unit": "ms",
            "extra": "min 415.42ms, stddev 12.46ms"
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
        "date": 1792045386889,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1694.42,
            "unit": "ms",
            "extra": "min 1636.48ms, stddev 1375.97ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1264.58,
            "unit": "ms",
            "extra": "min 1217.41ms, stddev 316.74ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.99,
            "unit": "ms",
            "extra": "min 4.83ms, stddev 0.21ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.55,
            "unit": "ms",
            "extra": "min 32.65ms, stddev 1.3ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.97,
            "unit": "ms",
            "extra": "min 1.84ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.63,
            "unit": "ms",
            "extra": "min 1.55ms, stddev 0.05ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 90.53,
            "unit": "ms",
            "extra": "min 85.97ms, stddev 2.63ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.03,
            "unit": "ms",
            "extra": "min 60.98ms, stddev 65.72ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1637.23,
            "unit": "ms",
            "extra": "min 1586.05ms, stddev 22.91ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1182.77,
            "unit": "ms",
            "extra": "min 1111.36ms, stddev 98.28ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 889.22,
            "unit": "ms",
            "extra": "min 888.13ms, stddev 4.68ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 888.26,
            "unit": "ms",
            "extra": "min 882.74ms, stddev 5.62ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 971.26,
            "unit": "ms",
            "extra": "min 967.96ms, stddev 5.03ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 873.51,
            "unit": "ms",
            "extra": "min 871.65ms, stddev 1.86ms"
          },
          {
            "name": "whale/asset_search",
            "value": 33.21,
            "unit": "ms",
            "extra": "min 32.9ms, stddev 0.55ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.67,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.03ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1331.43,
            "unit": "ms",
            "extra": "min 1328.93ms, stddev 5.71ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 652.08,
            "unit": "ms",
            "extra": "min 631.43ms, stddev 120.7ms"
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
        "date": 1792131585718,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1225.5,
            "unit": "ms",
            "extra": "min 1175.9ms, stddev 1116.98ms"
          },
          {
            "name": "small/user_unlock",
            "value": 834.24,
            "unit": "ms",
            "extra": "min 818.25ms, stddev 287.27ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.75,
            "unit": "ms",
            "extra": "min 3.27ms, stddev 0.23ms"
          },
          {
            "name": "small/asset_search",
            "value": 25.12,
            "unit": "ms",
            "extra": "min 23.37ms, stddev 0.92ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.39,
            "unit": "ms",
            "extra": "min 1.32ms, stddev 0.59ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.12,
            "unit": "ms",
            "extra": "min 1.06ms, stddev 0.35ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 60.62,
            "unit": "ms",
            "extra": "min 59.94ms, stddev 0.64ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 40.05,
            "unit": "ms",
            "extra": "min 38.04ms, stddev 1.69ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1228.68,
            "unit": "ms",
            "extra": "min 1175.7ms, stddev 58.2ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 878.88,
            "unit": "ms",
            "extra": "min 812.65ms, stddev 34.64ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 615.2,
            "unit": "ms",
            "extra": "min 592.85ms, stddev 10.87ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 613.61,
            "unit": "ms",
            "extra": "min 610.95ms, stddev 2.96ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 676.74,
            "unit": "ms",
            "extra": "min 655.36ms, stddev 12.05ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 596.54,
            "unit": "ms",
            "extra": "min 589.76ms, stddev 13.86ms"
          },
          {
            "name": "whale/asset_search",
            "value": 27.04,
            "unit": "ms",
            "extra": "min 23.65ms, stddev 2.76ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.39ms, stddev 0.19ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.18,
            "unit": "ms",
            "extra": "min 1.14ms, stddev 0.09ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 898.67,
            "unit": "ms",
            "extra": "min 882.35ms, stddev 14.38ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 445.13,
            "unit": "ms",
            "extra": "min 423.28ms, stddev 10.07ms"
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
        "date": 1792217072286,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1638.74,
            "unit": "ms",
            "extra": "min 1636.11ms, stddev 1362.27ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1152.69,
            "unit": "ms",
            "extra": "min 1075.14ms, stddev 344.78ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.13,
            "unit": "ms",
            "extra": "min 5.03ms, stddev 0.1ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.58,
            "unit": "ms",
            "extra": "min 34.23ms, stddev 1.03ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.96,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.14ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.68,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 89.7,
            "unit": "ms",
            "extra": "min 88.65ms, stddev 1.24ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 60.97,
            "unit": "ms",
            "extra": "min 59.75ms, stddev 30.78ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1695.39,
            "unit": "ms",
            "extra": "min 1640.02ms, stddev 42.83ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1235.32,
            "unit": "ms",
            "extra": "min 1102.22ms, stddev 97.66ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 890.98,
            "unit": "ms",
            "extra": "min 888.8ms, stddev 3.15ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 892.69,
            "unit": "ms",
            "extra": "min 891.45ms, stddev 2.97ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 977.63,
            "unit": "ms",
            "extra": "min 973.37ms, stddev 3.0ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 881.07,
            "unit": "ms",
            "extra": "min 878.81ms, stddev 1.25ms"
          },
          {
            "name": "whale/asset_search",
            "value": 35.06,
            "unit": "ms",
            "extra": "min 34.14ms, stddev 0.97ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.96,
            "unit": "ms",
            "extra": "min 1.82ms, stddev 0.07ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.57,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1343.04,
            "unit": "ms",
            "extra": "min 1338.22ms, stddev 7.15ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 682.75,
            "unit": "ms",
            "extra": "min 652.77ms, stddev 16.61ms"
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
        "date": 1792305209399,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1909.96,
            "unit": "ms",
            "extra": "min 1829.25ms, stddev 1592.16ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1308.54,
            "unit": "ms",
            "extra": "min 1217.1ms, stddev 430.75ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.29,
            "unit": "ms",
            "extra": "min 6.06ms, stddev 0.31ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.16,
            "unit": "ms",
            "extra": "min 39.8ms, stddev 1.22ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.33ms, stddev 0.19ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 1.88ms, stddev 0.18ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 102.43,
            "unit": "ms",
            "extra": "min 100.69ms, stddev 12.76ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 70.49,
            "unit": "ms",
            "extra": "min 68.58ms, stddev 20.47ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1803.69,
            "unit": "ms",
            "extra": "min 1738.36ms, stddev 53.27ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1325.25,
            "unit": "ms",
            "extra": "min 1313.14ms, stddev 10.84ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1041.37,
            "unit": "ms",
            "extra": "min 1037.2ms, stddev 5.14ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1038.4,
            "unit": "ms",
            "extra": "min 1034.23ms, stddev 7.6ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1146.3,
            "unit": "ms",
            "extra": "min 1137.37ms, stddev 9.64ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1029.86,
            "unit": "ms",
            "extra": "min 1015.32ms, stddev 10.52ms"
          },
          {
            "name": "whale/asset_search",
            "value": 39.98,
            "unit": "ms",
            "extra": "min 39.35ms, stddev 0.35ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.46,
            "unit": "ms",
            "extra": "min 2.34ms, stddev 0.11ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.93,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1566.03,
            "unit": "ms",
            "extra": "min 1551.25ms, stddev 8.87ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 727.76,
            "unit": "ms",
            "extra": "min 723.91ms, stddev 44.0ms"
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
        "date": 1792392179561,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1176.7,
            "unit": "ms",
            "extra": "min 1124.71ms, stddev 966.75ms"
          },
          {
            "name": "small/user_unlock",
            "value": 804.16,
            "unit": "ms",
            "extra": "min 796.12ms, stddev 247.33ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.49,
            "unit": "ms",
            "extra": "min 3.43ms, stddev 0.06ms"
          },
          {
            "name": "small/asset_search",
            "value": 24.32,
            "unit": "ms",
            "extra": "min 23.01ms, stddev 0.64ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.38,
            "unit": "ms",
            "extra": "min 1.35ms, stddev 0.06ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.13,
            "unit": "ms",
            "extra": "min 1.06ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 58.4,
            "unit": "ms",
            "extra": "min 57.41ms, stddev 1.0ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 39.13,
            "unit": "ms",
            "extra": "min 38.6ms, stddev 0.48ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1124.96,
            "unit": "ms",
            "extra": "min 1121.69ms, stddev 26.84ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 816.54,
            "unit": "ms",
            "extra": "min 785.83ms, stddev 30.54ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 593.06,
            "unit": "ms",
            "extra": "min 584.56ms, stddev 6.12ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 588.64,
            "unit": "ms",
            "extra": "min 585.6ms, stddev 2.94ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 644.44,
            "unit": "ms",
            "extra": "min 640.09ms, stddev 3.5ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 580.65,
            "unit": "ms",
            "extra": "min 576.08ms, stddev 4.68ms"
          },
          {
            "name": "whale/asset_search",
            "value": 23.95,
            "unit": "ms",
            "extra": "min 23.11ms, stddev 0.47ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.38,
            "unit": "ms",
            "extra": "min 1.27ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.11,
            "unit": "ms",
            "extra": "min 0.99ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 869.75,
            "unit": "ms",
            "extra": "min 866.47ms, stddev 7.52ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 420.23,
            "unit": "ms",
            "extra": "min 419.93ms, stddev 4.02ms"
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
        "date": 1792477837614,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1847.58,
            "unit": "ms",
            "extra": "min 1805.19ms, stddev 1501.11ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1442.87,
            "unit": "ms",
            "extra": "min 1220.83ms, stddev 377.21ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.29,
            "unit": "ms",
            "extra": "min 5.92ms, stddev 0.19ms"
          },
          {
            "name": "small/asset_search",
            "value": 39.76,
            "unit": "ms",
            "extra": "min 39.49ms, stddev 0.31ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.43,
            "unit": "ms",
            "extra": "min 2.33ms, stddev 0.35ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.96,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.16ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 104.52,
            "unit": "ms",
            "extra": "min 101.72ms, stddev 4.24ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 68.71,
            "unit": "ms",
            "extra": "min 68.28ms, stddev 36.83ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1795.39,
            "unit": "ms",
            "extra": "min 1753.06ms, stddev 34.89ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1324.8,
            "unit": "ms",
            "extra": "min 1278.15ms, stddev 28.31ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1034.8,
            "unit": "ms",
            "extra": "min 1032.58ms, stddev 1.79ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1034.5,
            "unit": "ms",
            "extra": "min 1032.64ms, stddev 2.21ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1138.37,
            "unit": "ms",
            "extra": "min 1134.74ms, stddev 3.66ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1024,
            "unit": "ms",
            "extra": "min 1019.32ms, stddev 3.98ms"
          },
          {
            "name": "whale/asset_search",
            "value": 39.49,
            "unit": "ms",
            "extra": "min 39.34ms, stddev 0.68ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.62,
            "unit": "ms",
            "extra": "min 2.33ms, stddev 0.16ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.95ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1556.26,
            "unit": "ms",
            "extra": "min 1554.0ms, stddev 3.53ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 732.65,
            "unit": "ms",
            "extra": "min 730.4ms, stddev 5.79ms"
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
        "date": 1792564346303,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2133.64,
            "unit": "ms",
            "extra": "min 2049.53ms, stddev 1657.68ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1364.09,
            "unit": "ms",
            "extra": "min 1344.1ms, stddev 419.79ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.53,
            "unit": "ms",
            "extra": "min 6.45ms, stddev 0.23ms"
          },
          {
            "name": "small/asset_search",
            "value": 41.16,
            "unit": "ms",
            "extra": "min 40.49ms, stddev 0.7ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.5,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.1ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.04ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.02,
            "unit": "ms",
            "extra": "min 124.86ms, stddev 1.24ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.34,
            "unit": "ms",
            "extra": "min 83.54ms, stddev 1.6ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2059.05,
            "unit": "ms",
            "extra": "min 2046.52ms, stddev 23.46ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1462.72,
            "unit": "ms",
            "extra": "min 1414.25ms, stddev 24.91ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1046.42,
            "unit": "ms",
            "extra": "min 1029.99ms, stddev 7.85ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1045.07,
            "unit": "ms",
            "extra": "min 1032.34ms, stddev 6.94ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1156.61,
            "unit": "ms",
            "extra": "min 1147.44ms, stddev 4.8ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1033.92,
            "unit": "ms",
            "extra": "min 1021.4ms, stddev 6.55ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.56,
            "unit": "ms",
            "extra": "min 40.81ms, stddev 0.55ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.57,
            "unit": "ms",
            "extra": "min 2.47ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.18,
            "unit": "ms",
            "extra": "min 2.12ms, stddev 0.06ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1635.3,
            "unit": "ms",
            "extra": "min 1629.64ms, stddev 4.37ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 802.61,
            "unit": "ms",
            "extra": "min 797.22ms, stddev 3.62ms"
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
        "date": 1792651028064,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2099.6,
            "unit": "ms",
            "extra": "min 2052.12ms, stddev 1658.31ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1359.66,
            "unit": "ms",
            "extra": "min 1354.01ms, stddev 435.08ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.81,
            "unit": "ms",
            "extra": "min 6.48ms, stddev 0.25ms"
          },
          {
            "name": "small/asset_search",
            "value": 42.05,
            "unit": "ms",
            "extra": "min 40.67ms, stddev 1.63ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.61,
            "unit": "ms",
            "extra": "min 2.51ms, stddev 0.07ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.23,
            "unit": "ms",
            "extra": "min 2.18ms, stddev 0.07ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.25,
            "unit": "ms",
            "extra": "min 126.79ms, stddev 0.33ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.82,
            "unit": "ms",
            "extra": "min 84.9ms, stddev 0.98ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2100.15,
            "unit": "ms",
            "extra": "min 2051.12ms, stddev 29.43ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1428.09,
            "unit": "ms",
            "extra": "min 1424.81ms, stddev 9.36ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1039.75,
            "unit": "ms",
            "extra": "min 1036.26ms, stddev 2.79ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1042.22,
            "unit": "ms",
            "extra": "min 1039.36ms, stddev 1.63ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1151.58,
            "unit": "ms",
            "extra": "min 1147.44ms, stddev 2.93ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1028.4,
            "unit": "ms",
            "extra": "min 1024.52ms, stddev 2.05ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.98,
            "unit": "ms",
            "extra": "min 40.7ms, stddev 0.58ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.5,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.06ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.05ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1639.35,
            "unit": "ms",
            "extra": "min 1632.49ms, stddev 5.25ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 800.7,
            "unit": "ms",
            "extra": "min 796.16ms, stddev 3.04ms"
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
        "date": 1792737043748,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2208.11,
            "unit": "ms",
            "extra": "min 2139.52ms, stddev 1750.99ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1400.01,
            "unit": "ms",
            "extra": "min 1383.49ms, stddev 428.79ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.26,
            "unit": "ms",
            "extra": "min 7.05ms, stddev 0.13ms"
          },
          {
            "name": "small/asset_search",
            "value": 45.72,
            "unit": "ms",
            "extra": "min 42.83ms, stddev 1.38ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.84,
            "unit": "ms",
            "extra": "min 2.48ms, stddev 0.18ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.29,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.1ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 132.78,
            "unit": "ms",
            "extra": "min 130.91ms, stddev 1.32ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 89.17,
            "unit": "ms",
            "extra": "min 86.89ms, stddev 1.32ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2155.67,
            "unit": "ms",
            "extra": "min 2103.22ms, stddev 37.2ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1458.26,
            "unit": "ms",
            "extra": "min 1445.78ms, stddev 11.95ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1043.43,
            "unit": "ms",
            "extra": "min 1035.88ms, stddev 6.68ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1040.03,
            "unit": "ms",
            "extra": "min 1033.23ms, stddev 6.98ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1153.51,
            "unit": "ms",
            "extra": "min 1147.47ms, stddev 5.72ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1029.91,
            "unit": "ms",
            "extra": "min 1017.45ms, stddev 9.4ms"
          },
          {
            "name": "whale/asset_search",
            "value": 43.62,
            "unit": "ms",
            "extra": "min 41.12ms, stddev 1.46ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.56,
            "unit": "ms",
            "extra": "min 2.43ms, stddev 0.08ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.08ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1629.74,
            "unit": "ms",
            "extra": "min 1626.67ms, stddev 8.57ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 802.52,
            "unit": "ms",
            "extra": "min 794.01ms, stddev 9.29ms"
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
        "date": 1792823131925,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2044.37,
            "unit": "ms",
            "extra": "min 2022.91ms, stddev 1614.14ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1356.95,
            "unit": "ms",
            "extra": "min 1332.0ms, stddev 415.15ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.4,
            "unit": "ms",
            "extra": "min 6.32ms, stddev 0.12ms"
          },
          {
            "name": "small/asset_search",
            "value": 40.35,
            "unit": "ms",
            "extra": "min 40.1ms, stddev 1.01ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.48,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.19ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.21ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.27,
            "unit": "ms",
            "extra": "min 122.99ms, stddev 34.42ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 82.47,
            "unit": "ms",
            "extra": "min 81.88ms, stddev 0.98ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1993.08,
            "unit": "ms",
            "extra": "min 1992.12ms, stddev 26.34ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1411.58,
            "unit": "ms",
            "extra": "min 1397.61ms, stddev 7.91ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1032.17,
            "unit": "ms",
            "extra": "min 1027.35ms, stddev 5.31ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1033.3,
            "unit": "ms",
            "extra": "min 1025.45ms, stddev 5.22ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1140.95,
            "unit": "ms",
            "extra": "min 1136.16ms, stddev 3.94ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1017.44,
            "unit": "ms",
            "extra": "min 1014.37ms, stddev 4.69ms"
          },
          {
            "name": "whale/asset_search",
            "value": 40.52,
            "unit": "ms",
            "extra": "min 40.29ms, stddev 0.24ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.47,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.03ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.07ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1622.86,
            "unit": "ms",
            "extra": "min 1612.64ms, stddev 5.1ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 787.6,
            "unit": "ms",
            "extra": "min 785.66ms, stddev 3.7ms"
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
        "date": 1792910651993,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1921.33,
            "unit": "ms",
            "extra": "min 1688.66ms, stddev 1349.5ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1285.42,
            "unit": "ms",
            "extra": "min 1091.16ms, stddev 437.78ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.16,
            "unit": "ms",
            "extra": "min 4.81ms, stddev 0.2ms"
          },
          {
            "name": "small/asset_search",
            "value": 34.16,
            "unit": "ms",
            "extra": "min 33.3ms, stddev 1.31ms"
          },
          {
            "name": "small/manual_balances",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.83ms, stddev 0.08ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.54,
            "unit": "ms",
            "extra": "min 1.51ms, stddev 0.09ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 90.53,
            "unit": "ms",
            "extra": "min 87.76ms, stddev 12.75ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 61.74,
            "unit": "ms",
            "extra": "min 58.48ms, stddev 66.81ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1690.9,
            "unit": "ms",
            "extra": "min 1688.72ms, stddev 28.4ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1178.71,
            "unit": "ms",
            "extra": "min 1117.66ms, stddev 64.79ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 891.63,
            "unit": "ms",
            "extra": "min 890.59ms, stddev 4.22ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 892.98,
            "unit": "ms",
            "extra": "min 887.36ms, stddev 4.72ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 979.36,
            "unit": "ms",
            "extra": "min 967.77ms, stddev 6.45ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 879.78,
            "unit": "ms",
            "extra": "min 873.68ms, stddev 6.52ms"
          },
          {
            "name": "whale/asset_search",
            "value": 36.23,
            "unit": "ms",
            "extra": "min 33.8ms, stddev 1.51ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 1.86ms, stddev 0.22ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.63,
            "unit": "ms",
            "extra": "min 1.55ms, stddev 0.11ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1347.71,
            "unit": "ms",
            "extra": "min 1336.66ms, stddev 10.34ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 924.57,
            "unit": "ms",
            "extra": "min 763.28ms, stddev 109.58ms"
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
        "date": 1792997602332,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2201.52,
            "unit": "ms",
            "extra": "min 2079.52ms, stddev 1621.52ms"
          },
          {
            "name": "small/user_unlock",
            "value": 1353.78,
            "unit": "ms",
            "extra": "min 1346.81ms, stddev 433.85ms"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.64,
            "unit": "ms",
            "extra": "min 6.48ms, stddev 0.1ms"
          },
          {
            "name": "small/asset_search",
            "value": 41.02,
            "unit": "ms",
            "extra": "min 40.67ms, stddev 0.46ms"
          },
          {
            "name": "small/manual_balances",
            "value": 2.55,
            "unit": "ms",
            "extra": "min 2.44ms, stddev 0.09ms"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.16,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.08ms"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 125.6,
            "unit": "ms",
            "extra": "min 125.14ms, stddev 0.59ms"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.24,
            "unit": "ms",
            "extra": "min 83.88ms, stddev 0.67ms"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2113.26,
            "unit": "ms",
            "extra": "min 2099.11ms, stddev 23.97ms"
          },
          {
            "name": "whale/user_unlock",
            "value": 1435.6,
            "unit": "ms",
            "extra": "min 1416.5ms, stddev 28.15ms"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1051.26,
            "unit": "ms",
            "extra": "min 1043.47ms, stddev 5.05ms"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1049.4,
            "unit": "ms",
            "extra": "min 1043.05ms, stddev 13.09ms"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1161.54,
            "unit": "ms",
            "extra": "min 1154.3ms, stddev 9.94ms"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1044.32,
            "unit": "ms",
            "extra": "min 1029.28ms, stddev 12.89ms"
          },
          {
            "name": "whale/asset_search",
            "value": 41.41,
            "unit": "ms",
            "extra": "min 40.91ms, stddev 1.39ms"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.49,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.09ms"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.04ms"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1645.97,
            "unit": "ms",
            "extra": "min 1633.15ms, stddev 6.97ms"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 803.68,
            "unit": "ms",
            "extra": "min 799.79ms, stddev 7.37ms"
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
          "id": "ab6d370f1edb6bac47842f46b7f22e806bfa03c6",
          "message": "Merge pull request #13452 from rotki/renovate/pypi-aiohttp-vulnerability\n\nfix(deps): update dependency aiohttp to v3.14.4 [security]",
          "timestamp": "2026-10-26T15:55:12Z",
          "url": "https://github.com/rotki/rotki/commit/ab6d370f1edb6bac47842f46b7f22e806bfa03c6"
        },
        "date": 1793083488518,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1772.35,
            "unit": "ms",
            "extra": "min 1691.14ms, stddev 1439.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1143.17,
            "unit": "ms",
            "extra": "min 1058.34ms, stddev 349.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.39,
            "unit": "ms",
            "extra": "min 5.24ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 35.65,
            "unit": "ms",
            "extra": "min 34.97ms, stddev 0.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.97ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.57ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 93.57,
            "unit": "ms",
            "extra": "min 91.08ms, stddev 5.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 63.56,
            "unit": "ms",
            "extra": "min 60.78ms, stddev 25.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1743.76,
            "unit": "ms",
            "extra": "min 1690.0ms, stddev 35.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1157.55,
            "unit": "ms",
            "extra": "min 1110.07ms, stddev 107.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 896.14,
            "unit": "ms",
            "extra": "min 891.88ms, stddev 2.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 894.38,
            "unit": "ms",
            "extra": "min 893.48ms, stddev 3.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 981.21,
            "unit": "ms",
            "extra": "min 976.55ms, stddev 4.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 884.58,
            "unit": "ms",
            "extra": "min 878.19ms, stddev 4.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 37.15,
            "unit": "ms",
            "extra": "min 36.18ms, stddev 0.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.86ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.6ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1357.49,
            "unit": "ms",
            "extra": "min 1349.09ms, stddev 4.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 665.2,
            "unit": "ms",
            "extra": "min 658.59ms, stddev 53.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1793172037005,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2154.71,
            "unit": "ms",
            "extra": "min 2116.58ms, stddev 1748.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1419.01,
            "unit": "ms",
            "extra": "min 1368.86ms, stddev 416.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.8,
            "unit": "ms",
            "extra": "min 6.3ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 42.59,
            "unit": "ms",
            "extra": "min 41.75ms, stddev 0.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.71,
            "unit": "ms",
            "extra": "min 2.38ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.21,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 128.58,
            "unit": "ms",
            "extra": "min 127.61ms, stddev 1.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.66,
            "unit": "ms",
            "extra": "min 86.86ms, stddev 1.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2156.21,
            "unit": "ms",
            "extra": "min 2112.88ms, stddev 20.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1450.44,
            "unit": "ms",
            "extra": "min 1422.63ms, stddev 25.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1048.62,
            "unit": "ms",
            "extra": "min 1045.6ms, stddev 2.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1047.96,
            "unit": "ms",
            "extra": "min 1047.33ms, stddev 1.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1160.96,
            "unit": "ms",
            "extra": "min 1156.94ms, stddev 2.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1033.29,
            "unit": "ms",
            "extra": "min 1032.83ms, stddev 2.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 43.75,
            "unit": "ms",
            "extra": "min 41.48ms, stddev 1.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.63,
            "unit": "ms",
            "extra": "min 2.54ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.25,
            "unit": "ms",
            "extra": "min 2.13ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1637.87,
            "unit": "ms",
            "extra": "min 1634.71ms, stddev 3.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 807,
            "unit": "ms",
            "extra": "min 803.16ms, stddev 12.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1793259601644,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1413.53,
            "unit": "ms",
            "extra": "min 1383.26ms, stddev 1538.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 909.34,
            "unit": "ms",
            "extra": "min 842.91ms, stddev 297.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.34,
            "unit": "ms",
            "extra": "min 4.31ms, stddev 0.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 29.79,
            "unit": "ms",
            "extra": "min 28.71ms, stddev 0.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.63ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.32,
            "unit": "ms",
            "extra": "min 1.2ms, stddev 0.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 71.41,
            "unit": "ms",
            "extra": "min 70.18ms, stddev 2.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 46.98,
            "unit": "ms",
            "extra": "min 46.48ms, stddev 1.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1382.58,
            "unit": "ms",
            "extra": "min 1381.15ms, stddev 59.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 870.13,
            "unit": "ms",
            "extra": "min 861.62ms, stddev 197.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 635.62,
            "unit": "ms",
            "extra": "min 629.27ms, stddev 5.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 633.96,
            "unit": "ms",
            "extra": "min 630.16ms, stddev 6.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 688.97,
            "unit": "ms",
            "extra": "min 686.44ms, stddev 10.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 622.36,
            "unit": "ms",
            "extra": "min 609.03ms, stddev 12.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 30.45,
            "unit": "ms",
            "extra": "min 29.87ms, stddev 0.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.65,
            "unit": "ms",
            "extra": "min 1.53ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.22,
            "unit": "ms",
            "extra": "min 1.17ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 944.18,
            "unit": "ms",
            "extra": "min 933.78ms, stddev 9.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 468.85,
            "unit": "ms",
            "extra": "min 449.28ms, stddev 9.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1793346224469,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2155.92,
            "unit": "ms",
            "extra": "min 2087.89ms, stddev 1704.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1372.12,
            "unit": "ms",
            "extra": "min 1356.35ms, stddev 425.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.83,
            "unit": "ms",
            "extra": "min 6.59ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 42.38,
            "unit": "ms",
            "extra": "min 41.9ms, stddev 0.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.7,
            "unit": "ms",
            "extra": "min 2.62ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 2.13ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 128.25,
            "unit": "ms",
            "extra": "min 127.5ms, stddev 6.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.37,
            "unit": "ms",
            "extra": "min 86.67ms, stddev 10.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2101.77,
            "unit": "ms",
            "extra": "min 2049.16ms, stddev 44.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1436.74,
            "unit": "ms",
            "extra": "min 1420.96ms, stddev 35.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1043.29,
            "unit": "ms",
            "extra": "min 1039.08ms, stddev 2.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1045.8,
            "unit": "ms",
            "extra": "min 1038.94ms, stddev 4.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1151.18,
            "unit": "ms",
            "extra": "min 1146.11ms, stddev 3.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1033.87,
            "unit": "ms",
            "extra": "min 1027.96ms, stddev 3.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.37,
            "unit": "ms",
            "extra": "min 40.78ms, stddev 0.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.51,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.08ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1623.28,
            "unit": "ms",
            "extra": "min 1619.98ms, stddev 5.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 801.59,
            "unit": "ms",
            "extra": "min 792.88ms, stddev 8.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1793368506743,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2141.68,
            "unit": "ms",
            "extra": "min 2101.55ms, stddev 1621.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1401.85,
            "unit": "ms",
            "extra": "min 1368.04ms, stddev 414.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.52,
            "unit": "ms",
            "extra": "min 6.5ms, stddev 0.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 42.28,
            "unit": "ms",
            "extra": "min 41.02ms, stddev 1.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.46,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.23,
            "unit": "ms",
            "extra": "min 124.99ms, stddev 3.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.44,
            "unit": "ms",
            "extra": "min 84.45ms, stddev 1.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2100.96,
            "unit": "ms",
            "extra": "min 2049.49ms, stddev 23.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1429.97,
            "unit": "ms",
            "extra": "min 1429.51ms, stddev 7.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1045.76,
            "unit": "ms",
            "extra": "min 1042.52ms, stddev 5.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1047.02,
            "unit": "ms",
            "extra": "min 1044.99ms, stddev 3.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1155.47,
            "unit": "ms",
            "extra": "min 1148.97ms, stddev 4.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1031.74,
            "unit": "ms",
            "extra": "min 1030.46ms, stddev 3.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.74,
            "unit": "ms",
            "extra": "min 40.51ms, stddev 1.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.5,
            "unit": "ms",
            "extra": "min 2.44ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1638.1,
            "unit": "ms",
            "extra": "min 1635.42ms, stddev 5.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 799.84,
            "unit": "ms",
            "extra": "min 792.1ms, stddev 3.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1793431670990,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1900.75,
            "unit": "ms",
            "extra": "min 1896.75ms, stddev 1569.2ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1304.29,
            "unit": "ms",
            "extra": "min 1250.83ms, stddev 399.13ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.23,
            "unit": "ms",
            "extra": "min 6.05ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.71,
            "unit": "ms",
            "extra": "min 40.3ms, stddev 0.48ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.56,
            "unit": "ms",
            "extra": "min 2.48ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 106.88,
            "unit": "ms",
            "extra": "min 102.54ms, stddev 6.43ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 71.22,
            "unit": "ms",
            "extra": "min 70.24ms, stddev 12.4ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1844.68,
            "unit": "ms",
            "extra": "min 1807.1ms, stddev 35.75ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1307.43,
            "unit": "ms",
            "extra": "min 1290.38ms, stddev 12.3ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1051.82,
            "unit": "ms",
            "extra": "min 1036.61ms, stddev 7.69ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1051.77,
            "unit": "ms",
            "extra": "min 1040.88ms, stddev 5.77ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1156.54,
            "unit": "ms",
            "extra": "min 1147.21ms, stddev 5.18ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1036.93,
            "unit": "ms",
            "extra": "min 1031.03ms, stddev 6.05ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.57,
            "unit": "ms",
            "extra": "min 40.2ms, stddev 0.29ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.6,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1577.86,
            "unit": "ms",
            "extra": "min 1564.62ms, stddev 9.61ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 750.7,
            "unit": "ms",
            "extra": "min 731.32ms, stddev 10.36ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
        "date": 1793520053615,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2159.62,
            "unit": "ms",
            "extra": "min 2083.75ms, stddev 1643.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1358.72,
            "unit": "ms",
            "extra": "min 1356.08ms, stddev 430.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.54,
            "unit": "ms",
            "extra": "min 6.4ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.89,
            "unit": "ms",
            "extra": "min 40.82ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.47,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.51,
            "unit": "ms",
            "extra": "min 126.04ms, stddev 1.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.05,
            "unit": "ms",
            "extra": "min 84.85ms, stddev 0.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2101.06,
            "unit": "ms",
            "extra": "min 2050.36ms, stddev 27.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1431.72,
            "unit": "ms",
            "extra": "min 1426.73ms, stddev 4.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1048.26,
            "unit": "ms",
            "extra": "min 1042.13ms, stddev 3.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1049.03,
            "unit": "ms",
            "extra": "min 1045.4ms, stddev 3.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1161.12,
            "unit": "ms",
            "extra": "min 1153.46ms, stddev 3.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1036.72,
            "unit": "ms",
            "extra": "min 1030.33ms, stddev 3.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.39,
            "unit": "ms",
            "extra": "min 41.17ms, stddev 1.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.5ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1642.31,
            "unit": "ms",
            "extra": "min 1640.2ms, stddev 11.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 802.96,
            "unit": "ms",
            "extra": "min 798.45ms, stddev 5.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1793606746124,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2079.73,
            "unit": "ms",
            "extra": "min 2047.22ms, stddev 1684.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1354.89,
            "unit": "ms",
            "extra": "min 1349.13ms, stddev 428.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.55,
            "unit": "ms",
            "extra": "min 6.4ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.78,
            "unit": "ms",
            "extra": "min 40.35ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.49,
            "unit": "ms",
            "extra": "min 2.42ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.16,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 125.13,
            "unit": "ms",
            "extra": "min 124.35ms, stddev 1.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 84.99,
            "unit": "ms",
            "extra": "min 83.75ms, stddev 1.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2049.69,
            "unit": "ms",
            "extra": "min 2047.95ms, stddev 1.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1423.95,
            "unit": "ms",
            "extra": "min 1413.17ms, stddev 21.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1043.21,
            "unit": "ms",
            "extra": "min 1037.92ms, stddev 3.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1040.93,
            "unit": "ms",
            "extra": "min 1038.63ms, stddev 5.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1153.73,
            "unit": "ms",
            "extra": "min 1151.67ms, stddev 3.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1028.44,
            "unit": "ms",
            "extra": "min 1023.99ms, stddev 4.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.72,
            "unit": "ms",
            "extra": "min 40.58ms, stddev 0.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.52,
            "unit": "ms",
            "extra": "min 2.4ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1628.49,
            "unit": "ms",
            "extra": "min 1626.64ms, stddev 5.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 797.47,
            "unit": "ms",
            "extra": "min 792.82ms, stddev 2.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1793694551589,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2156.35,
            "unit": "ms",
            "extra": "min 2106.45ms, stddev 1717.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1381.96,
            "unit": "ms",
            "extra": "min 1362.52ms, stddev 444.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.78,
            "unit": "ms",
            "extra": "min 6.71ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 43.16,
            "unit": "ms",
            "extra": "min 41.82ms, stddev 0.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.42ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 129.59,
            "unit": "ms",
            "extra": "min 127.81ms, stddev 3.84ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.02,
            "unit": "ms",
            "extra": "min 86.6ms, stddev 11.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2104.27,
            "unit": "ms",
            "extra": "min 2101.26ms, stddev 29.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1445.29,
            "unit": "ms",
            "extra": "min 1429.08ms, stddev 7.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1053.09,
            "unit": "ms",
            "extra": "min 1049.45ms, stddev 1.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1054.15,
            "unit": "ms",
            "extra": "min 1053.85ms, stddev 0.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1165.23,
            "unit": "ms",
            "extra": "min 1162.22ms, stddev 2.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1039.86,
            "unit": "ms",
            "extra": "min 1034.6ms, stddev 2.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 42.3,
            "unit": "ms",
            "extra": "min 42.19ms, stddev 0.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.43ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1655.73,
            "unit": "ms",
            "extra": "min 1654.65ms, stddev 1.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 811.07,
            "unit": "ms",
            "extra": "min 807.23ms, stddev 4.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1793779068223,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2222.97,
            "unit": "ms",
            "extra": "min 2211.1ms, stddev 1722.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1416.84,
            "unit": "ms",
            "extra": "min 1406.09ms, stddev 449.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.77,
            "unit": "ms",
            "extra": "min 7.22ms, stddev 0.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 46.43,
            "unit": "ms",
            "extra": "min 44.83ms, stddev 1.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.86,
            "unit": "ms",
            "extra": "min 2.68ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.26,
            "unit": "ms",
            "extra": "min 2.23ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 135.28,
            "unit": "ms",
            "extra": "min 133.0ms, stddev 8.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 91.49,
            "unit": "ms",
            "extra": "min 89.96ms, stddev 1.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2209.06,
            "unit": "ms",
            "extra": "min 2157.52ms, stddev 27.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1480.78,
            "unit": "ms",
            "extra": "min 1465.26ms, stddev 21.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1057.71,
            "unit": "ms",
            "extra": "min 1055.52ms, stddev 3.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1058.81,
            "unit": "ms",
            "extra": "min 1058.41ms, stddev 4.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1166.09,
            "unit": "ms",
            "extra": "min 1163.99ms, stddev 2.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1046.04,
            "unit": "ms",
            "extra": "min 1039.5ms, stddev 4.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 46.22,
            "unit": "ms",
            "extra": "min 44.5ms, stddev 1.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.75,
            "unit": "ms",
            "extra": "min 2.53ms, stddev 0.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.32,
            "unit": "ms",
            "extra": "min 2.12ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1662.71,
            "unit": "ms",
            "extra": "min 1653.47ms, stddev 11.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 830.81,
            "unit": "ms",
            "extra": "min 821.25ms, stddev 10.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1793866972748,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1821.22,
            "unit": "ms",
            "extra": "min 1790.12ms, stddev 1577.72ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1370.24,
            "unit": "ms",
            "extra": "min 1223.03ms, stddev 427.58ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.06,
            "unit": "ms",
            "extra": "min 5.79ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.03,
            "unit": "ms",
            "extra": "min 38.67ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.3ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 101.16,
            "unit": "ms",
            "extra": "min 99.44ms, stddev 14.3ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 68.95,
            "unit": "ms",
            "extra": "min 67.98ms, stddev 16.33ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1792.93,
            "unit": "ms",
            "extra": "min 1791.04ms, stddev 1.49ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1295.44,
            "unit": "ms",
            "extra": "min 1289.4ms, stddev 6.62ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1046.99,
            "unit": "ms",
            "extra": "min 1043.64ms, stddev 2.06ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1046.59,
            "unit": "ms",
            "extra": "min 1046.0ms, stddev 2.36ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1150.87,
            "unit": "ms",
            "extra": "min 1148.35ms, stddev 3.36ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1032.68,
            "unit": "ms",
            "extra": "min 1031.27ms, stddev 5.27ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.04,
            "unit": "ms",
            "extra": "min 39.37ms, stddev 0.65ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.58,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1574.5,
            "unit": "ms",
            "extra": "min 1571.02ms, stddev 5.81ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 732.26,
            "unit": "ms",
            "extra": "min 730.97ms, stddev 1.42ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
        "date": 1793953510620,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1476.12,
            "unit": "ms",
            "extra": "min 1427.62ms, stddev 1251.47ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1195.04,
            "unit": "ms",
            "extra": "min 1142.79ms, stddev 423.05ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.96,
            "unit": "ms",
            "extra": "min 4.94ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.47,
            "unit": "ms",
            "extra": "min 32.41ms, stddev 1.15ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.75,
            "unit": "ms",
            "extra": "min 1.59ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 83.41,
            "unit": "ms",
            "extra": "min 82.93ms, stddev 17.79ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 56.85,
            "unit": "ms",
            "extra": "min 55.68ms, stddev 7.11ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1477,
            "unit": "ms",
            "extra": "min 1426.89ms, stddev 22.23ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1083.98,
            "unit": "ms",
            "extra": "min 1080.5ms, stddev 51.98ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 845.42,
            "unit": "ms",
            "extra": "min 844.57ms, stddev 2.97ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 844.96,
            "unit": "ms",
            "extra": "min 844.13ms, stddev 2.19ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 931.96,
            "unit": "ms",
            "extra": "min 930.03ms, stddev 2.87ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 835.29,
            "unit": "ms",
            "extra": "min 833.67ms, stddev 3.37ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.88,
            "unit": "ms",
            "extra": "min 32.6ms, stddev 0.44ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.16,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.01ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.81,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1274.75,
            "unit": "ms",
            "extra": "min 1265.19ms, stddev 6.89ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 601.87,
            "unit": "ms",
            "extra": "min 600.94ms, stddev 0.98ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
        "date": 1794037499669,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2052.32,
            "unit": "ms",
            "extra": "min 2049.66ms, stddev 1686.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1354.39,
            "unit": "ms",
            "extra": "min 1350.54ms, stddev 432.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.67,
            "unit": "ms",
            "extra": "min 6.53ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.91,
            "unit": "ms",
            "extra": "min 41.45ms, stddev 0.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.59,
            "unit": "ms",
            "extra": "min 2.54ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.16,
            "unit": "ms",
            "extra": "min 2.08ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.53,
            "unit": "ms",
            "extra": "min 125.81ms, stddev 1.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.86,
            "unit": "ms",
            "extra": "min 84.59ms, stddev 0.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2051.34,
            "unit": "ms",
            "extra": "min 2049.42ms, stddev 1.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1430.64,
            "unit": "ms",
            "extra": "min 1419.14ms, stddev 7.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1050.67,
            "unit": "ms",
            "extra": "min 1047.39ms, stddev 1.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1052.1,
            "unit": "ms",
            "extra": "min 1048.64ms, stddev 1.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1160.03,
            "unit": "ms",
            "extra": "min 1154.98ms, stddev 4.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1036.34,
            "unit": "ms",
            "extra": "min 1035.59ms, stddev 1.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.76,
            "unit": "ms",
            "extra": "min 40.96ms, stddev 0.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.6,
            "unit": "ms",
            "extra": "min 2.5ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1632.34,
            "unit": "ms",
            "extra": "min 1627.47ms, stddev 3.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 794.93,
            "unit": "ms",
            "extra": "min 789.74ms, stddev 3.84ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794124403637,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2081.96,
            "unit": "ms",
            "extra": "min 2048.73ms, stddev 1631.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1343.36,
            "unit": "ms",
            "extra": "min 1341.65ms, stddev 433.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.55,
            "unit": "ms",
            "extra": "min 6.51ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.56,
            "unit": "ms",
            "extra": "min 40.18ms, stddev 1.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.49,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.05,
            "unit": "ms",
            "extra": "min 122.14ms, stddev 6.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 84.05,
            "unit": "ms",
            "extra": "min 83.1ms, stddev 12.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2050.12,
            "unit": "ms",
            "extra": "min 1995.72ms, stddev 24.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1428.66,
            "unit": "ms",
            "extra": "min 1412.44ms, stddev 25.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1047.64,
            "unit": "ms",
            "extra": "min 1044.75ms, stddev 4.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1051.17,
            "unit": "ms",
            "extra": "min 1047.7ms, stddev 2.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1163.26,
            "unit": "ms",
            "extra": "min 1154.31ms, stddev 5.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1039.25,
            "unit": "ms",
            "extra": "min 1034.22ms, stddev 3.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.8,
            "unit": "ms",
            "extra": "min 40.14ms, stddev 0.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1630.51,
            "unit": "ms",
            "extra": "min 1624.28ms, stddev 8.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 792.69,
            "unit": "ms",
            "extra": "min 791.95ms, stddev 3.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794213359693,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2190.06,
            "unit": "ms",
            "extra": "min 2155.58ms, stddev 1721.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1544.35,
            "unit": "ms",
            "extra": "min 1375.47ms, stddev 419.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.07,
            "unit": "ms",
            "extra": "min 6.74ms, stddev 0.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 43.41,
            "unit": "ms",
            "extra": "min 42.61ms, stddev 1.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.71,
            "unit": "ms",
            "extra": "min 2.47ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.24,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 128.88,
            "unit": "ms",
            "extra": "min 125.59ms, stddev 1.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 87.72,
            "unit": "ms",
            "extra": "min 86.91ms, stddev 0.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2208.25,
            "unit": "ms",
            "extra": "min 2154.3ms, stddev 43.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1468.5,
            "unit": "ms",
            "extra": "min 1441.84ms, stddev 16.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1053.79,
            "unit": "ms",
            "extra": "min 1050.34ms, stddev 2.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1055.12,
            "unit": "ms",
            "extra": "min 1053.26ms, stddev 2.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1163.47,
            "unit": "ms",
            "extra": "min 1162.94ms, stddev 0.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1042.4,
            "unit": "ms",
            "extra": "min 1041.98ms, stddev 1.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 44.19,
            "unit": "ms",
            "extra": "min 43.16ms, stddev 0.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.7,
            "unit": "ms",
            "extra": "min 2.59ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.28,
            "unit": "ms",
            "extra": "min 2.19ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1659.55,
            "unit": "ms",
            "extra": "min 1643.96ms, stddev 11.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 816.46,
            "unit": "ms",
            "extra": "min 814.85ms, stddev 2.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794300609381,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1172.99,
            "unit": "ms",
            "extra": "min 1123.32ms, stddev 1024.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 787.52,
            "unit": "ms",
            "extra": "min 736.07ms, stddev 282.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.44,
            "unit": "ms",
            "extra": "min 3.38ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 23.26,
            "unit": "ms",
            "extra": "min 22.98ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.35,
            "unit": "ms",
            "extra": "min 1.24ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.05,
            "unit": "ms",
            "extra": "min 0.99ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 58.12,
            "unit": "ms",
            "extra": "min 57.91ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 38.41,
            "unit": "ms",
            "extra": "min 37.67ms, stddev 0.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1172.89,
            "unit": "ms",
            "extra": "min 1171.3ms, stddev 45.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 820.15,
            "unit": "ms",
            "extra": "min 768.79ms, stddev 63.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 587.51,
            "unit": "ms",
            "extra": "min 585.29ms, stddev 1.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 587.01,
            "unit": "ms",
            "extra": "min 585.36ms, stddev 1.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 645.89,
            "unit": "ms",
            "extra": "min 642.24ms, stddev 2.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 580.76,
            "unit": "ms",
            "extra": "min 578.38ms, stddev 1.51ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 23.52,
            "unit": "ms",
            "extra": "min 23.31ms, stddev 0.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.37,
            "unit": "ms",
            "extra": "min 1.36ms, stddev 0.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.12,
            "unit": "ms",
            "extra": "min 1.1ms, stddev 0.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 871.83,
            "unit": "ms",
            "extra": "min 867.97ms, stddev 4.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 410.75,
            "unit": "ms",
            "extra": "min 408.9ms, stddev 3.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794384841986,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2153.69,
            "unit": "ms",
            "extra": "min 2104.48ms, stddev 1785.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1329.06,
            "unit": "ms",
            "extra": "min 1317.16ms, stddev 471.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.64,
            "unit": "ms",
            "extra": "min 6.53ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 42.95,
            "unit": "ms",
            "extra": "min 41.32ms, stddev 0.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.47,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.06,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 128.2,
            "unit": "ms",
            "extra": "min 125.92ms, stddev 1.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 86.53,
            "unit": "ms",
            "extra": "min 84.21ms, stddev 1.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2156.78,
            "unit": "ms",
            "extra": "min 2103.59ms, stddev 38.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1440.98,
            "unit": "ms",
            "extra": "min 1405.85ms, stddev 20.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1051.63,
            "unit": "ms",
            "extra": "min 1048.97ms, stddev 2.51ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1052.32,
            "unit": "ms",
            "extra": "min 1050.64ms, stddev 3.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1162.86,
            "unit": "ms",
            "extra": "min 1158.16ms, stddev 3.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1039.64,
            "unit": "ms",
            "extra": "min 1039.28ms, stddev 3.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 44.55,
            "unit": "ms",
            "extra": "min 42.72ms, stddev 1.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.77,
            "unit": "ms",
            "extra": "min 2.5ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.26,
            "unit": "ms",
            "extra": "min 2.17ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1646.67,
            "unit": "ms",
            "extra": "min 1636.98ms, stddev 6.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 806.14,
            "unit": "ms",
            "extra": "min 797.77ms, stddev 6.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794473277255,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2317.94,
            "unit": "ms",
            "extra": "min 2216.85ms, stddev 1714.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1404.18,
            "unit": "ms",
            "extra": "min 1368.9ms, stddev 440.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 8.04,
            "unit": "ms",
            "extra": "min 7.67ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 47.21,
            "unit": "ms",
            "extra": "min 46.24ms, stddev 0.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 3.1,
            "unit": "ms",
            "extra": "min 2.83ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.41,
            "unit": "ms",
            "extra": "min 2.25ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 138.51,
            "unit": "ms",
            "extra": "min 135.29ms, stddev 4.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 91.8,
            "unit": "ms",
            "extra": "min 88.82ms, stddev 70.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2266.35,
            "unit": "ms",
            "extra": "min 2212.71ms, stddev 29.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1462.93,
            "unit": "ms",
            "extra": "min 1427.77ms, stddev 43.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1066.97,
            "unit": "ms",
            "extra": "min 1054.23ms, stddev 8.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1070.76,
            "unit": "ms",
            "extra": "min 1050.04ms, stddev 9.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1176.87,
            "unit": "ms",
            "extra": "min 1170.97ms, stddev 4.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1055.11,
            "unit": "ms",
            "extra": "min 1051.12ms, stddev 11.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 45.8,
            "unit": "ms",
            "extra": "min 45.38ms, stddev 0.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.8,
            "unit": "ms",
            "extra": "min 2.62ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.29,
            "unit": "ms",
            "extra": "min 2.22ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1666.21,
            "unit": "ms",
            "extra": "min 1660.5ms, stddev 6.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 827.26,
            "unit": "ms",
            "extra": "min 815.89ms, stddev 9.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794559193755,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2048.94,
            "unit": "ms",
            "extra": "min 2026.93ms, stddev 1656.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1311.23,
            "unit": "ms",
            "extra": "min 1296.9ms, stddev 426.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.53,
            "unit": "ms",
            "extra": "min 6.47ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.37,
            "unit": "ms",
            "extra": "min 40.22ms, stddev 0.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.52,
            "unit": "ms",
            "extra": "min 2.38ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.84,
            "unit": "ms",
            "extra": "min 122.28ms, stddev 0.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 83.87,
            "unit": "ms",
            "extra": "min 82.89ms, stddev 0.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2059.42,
            "unit": "ms",
            "extra": "min 2049.16ms, stddev 31.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1392.14,
            "unit": "ms",
            "extra": "min 1373.81ms, stddev 10.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1056.62,
            "unit": "ms",
            "extra": "min 1049.06ms, stddev 6.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1058.26,
            "unit": "ms",
            "extra": "min 1046.66ms, stddev 7.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1163.58,
            "unit": "ms",
            "extra": "min 1155.23ms, stddev 8.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1045.26,
            "unit": "ms",
            "extra": "min 1030.99ms, stddev 8.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.28,
            "unit": "ms",
            "extra": "min 40.08ms, stddev 1.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.47,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1641.86,
            "unit": "ms",
            "extra": "min 1619.94ms, stddev 13.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 800.07,
            "unit": "ms",
            "extra": "min 788.93ms, stddev 8.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794643133761,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2381.67,
            "unit": "ms",
            "extra": "min 2260.66ms, stddev 1937.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1458.82,
            "unit": "ms",
            "extra": "min 1389.21ms, stddev 471.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 8.69,
            "unit": "ms",
            "extra": "min 7.48ms, stddev 0.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 49.79,
            "unit": "ms",
            "extra": "min 48.13ms, stddev 1.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 3.22,
            "unit": "ms",
            "extra": "min 2.98ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.83,
            "unit": "ms",
            "extra": "min 2.5ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 140.55,
            "unit": "ms",
            "extra": "min 138.11ms, stddev 7.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 96.27,
            "unit": "ms",
            "extra": "min 90.88ms, stddev 38.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2367.99,
            "unit": "ms",
            "extra": "min 2313.81ms, stddev 31.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1485.61,
            "unit": "ms",
            "extra": "min 1470.78ms, stddev 27.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1074.32,
            "unit": "ms",
            "extra": "min 1072.82ms, stddev 2.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1080.86,
            "unit": "ms",
            "extra": "min 1077.31ms, stddev 3.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1188.18,
            "unit": "ms",
            "extra": "min 1186.42ms, stddev 4.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1067.31,
            "unit": "ms",
            "extra": "min 1059.18ms, stddev 4.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 49.19,
            "unit": "ms",
            "extra": "min 47.43ms, stddev 1.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 3.13,
            "unit": "ms",
            "extra": "min 2.86ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.46,
            "unit": "ms",
            "extra": "min 2.31ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1684.91,
            "unit": "ms",
            "extra": "min 1677.19ms, stddev 5.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 850.62,
            "unit": "ms",
            "extra": "min 841.26ms, stddev 10.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794730804704,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1668.61,
            "unit": "ms",
            "extra": "min 1636.0ms, stddev 1344.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1051.5,
            "unit": "ms",
            "extra": "min 1008.71ms, stddev 354.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.93,
            "unit": "ms",
            "extra": "min 4.81ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33.29,
            "unit": "ms",
            "extra": "min 32.88ms, stddev 0.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.86,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.51ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.26,
            "unit": "ms",
            "extra": "min 85.39ms, stddev 27.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.62,
            "unit": "ms",
            "extra": "min 58.34ms, stddev 28.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1636.12,
            "unit": "ms",
            "extra": "min 1634.79ms, stddev 22.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1071.59,
            "unit": "ms",
            "extra": "min 1061.91ms, stddev 7.51ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 887.81,
            "unit": "ms",
            "extra": "min 887.7ms, stddev 2.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 887.55,
            "unit": "ms",
            "extra": "min 886.16ms, stddev 2.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 972.35,
            "unit": "ms",
            "extra": "min 970.59ms, stddev 1.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 875.77,
            "unit": "ms",
            "extra": "min 875.09ms, stddev 1.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 33.08,
            "unit": "ms",
            "extra": "min 32.76ms, stddev 0.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.83,
            "unit": "ms",
            "extra": "min 1.78ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.53,
            "unit": "ms",
            "extra": "min 1.51ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1337.2,
            "unit": "ms",
            "extra": "min 1334.47ms, stddev 1.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 644.82,
            "unit": "ms",
            "extra": "min 642.12ms, stddev 2.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794817713947,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1535.39,
            "unit": "ms",
            "extra": "min 1521.8ms, stddev 1346.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 875.14,
            "unit": "ms",
            "extra": "min 845.76ms, stddev 364.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.95,
            "unit": "ms",
            "extra": "min 4.7ms, stddev 0.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.95,
            "unit": "ms",
            "extra": "min 30.93ms, stddev 1.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.81ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.41,
            "unit": "ms",
            "extra": "min 1.22ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 76.67,
            "unit": "ms",
            "extra": "min 75.76ms, stddev 1.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 51.16,
            "unit": "ms",
            "extra": "min 49.35ms, stddev 1.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1536.46,
            "unit": "ms",
            "extra": "min 1382.73ms, stddev 80.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 918.26,
            "unit": "ms",
            "extra": "min 882.17ms, stddev 89.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 646.05,
            "unit": "ms",
            "extra": "min 638.16ms, stddev 5.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 639.6,
            "unit": "ms",
            "extra": "min 631.63ms, stddev 6.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 709.76,
            "unit": "ms",
            "extra": "min 703.86ms, stddev 3.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 632.92,
            "unit": "ms",
            "extra": "min 626.51ms, stddev 4.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.16,
            "unit": "ms",
            "extra": "min 29.92ms, stddev 1.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 1.5ms, stddev 0.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.45,
            "unit": "ms",
            "extra": "min 1.15ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 969.72,
            "unit": "ms",
            "extra": "min 953.99ms, stddev 23.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 474.65,
            "unit": "ms",
            "extra": "min 464.92ms, stddev 11.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794908541679,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2082.67,
            "unit": "ms",
            "extra": "min 1994.55ms, stddev 1611.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1348.81,
            "unit": "ms",
            "extra": "min 1302.8ms, stddev 400.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.36,
            "unit": "ms",
            "extra": "min 6.32ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.03,
            "unit": "ms",
            "extra": "min 39.83ms, stddev 0.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.4,
            "unit": "ms",
            "extra": "min 2.36ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 121.51,
            "unit": "ms",
            "extra": "min 120.4ms, stddev 0.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 84.09,
            "unit": "ms",
            "extra": "min 82.35ms, stddev 1.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2047.79,
            "unit": "ms",
            "extra": "min 1997.26ms, stddev 23.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1375.61,
            "unit": "ms",
            "extra": "min 1370.44ms, stddev 6.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1036.96,
            "unit": "ms",
            "extra": "min 1035.51ms, stddev 4.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1041.83,
            "unit": "ms",
            "extra": "min 1036.19ms, stddev 8.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1148.37,
            "unit": "ms",
            "extra": "min 1143.84ms, stddev 3.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1026.67,
            "unit": "ms",
            "extra": "min 1023.09ms, stddev 3.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.21,
            "unit": "ms",
            "extra": "min 39.78ms, stddev 0.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.45,
            "unit": "ms",
            "extra": "min 2.37ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1612.59,
            "unit": "ms",
            "extra": "min 1609.73ms, stddev 3.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 787.67,
            "unit": "ms",
            "extra": "min 784.39ms, stddev 4.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1794992468913,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1687.85,
            "unit": "ms",
            "extra": "min 1634.09ms, stddev 1320.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1017.03,
            "unit": "ms",
            "extra": "min 1001.62ms, stddev 381.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.88,
            "unit": "ms",
            "extra": "min 4.82ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33,
            "unit": "ms",
            "extra": "min 32.71ms, stddev 0.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.91,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.52ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.02,
            "unit": "ms",
            "extra": "min 84.7ms, stddev 75.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.75,
            "unit": "ms",
            "extra": "min 57.5ms, stddev 10.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1633.99,
            "unit": "ms",
            "extra": "min 1588.45ms, stddev 20.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1079.84,
            "unit": "ms",
            "extra": "min 1060.45ms, stddev 17.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 883.79,
            "unit": "ms",
            "extra": "min 882.83ms, stddev 3.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 885.33,
            "unit": "ms",
            "extra": "min 882.01ms, stddev 1.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 968.42,
            "unit": "ms",
            "extra": "min 965.17ms, stddev 2.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 872.51,
            "unit": "ms",
            "extra": "min 870.64ms, stddev 1.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.61,
            "unit": "ms",
            "extra": "min 32.32ms, stddev 0.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.82,
            "unit": "ms",
            "extra": "min 1.78ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.65,
            "unit": "ms",
            "extra": "min 1.51ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1327.15,
            "unit": "ms",
            "extra": "min 1326.03ms, stddev 1.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 639.94,
            "unit": "ms",
            "extra": "min 638.71ms, stddev 2.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1795079968460,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1847.16,
            "unit": "ms",
            "extra": "min 1804.29ms, stddev 1502.28ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1187.16,
            "unit": "ms",
            "extra": "min 1183.35ms, stddev 396.52ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.25,
            "unit": "ms",
            "extra": "min 6.01ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.55,
            "unit": "ms",
            "extra": "min 39.0ms, stddev 0.43ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.62,
            "unit": "ms",
            "extra": "min 2.51ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 2.02ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 104.2,
            "unit": "ms",
            "extra": "min 100.17ms, stddev 59.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 70.42,
            "unit": "ms",
            "extra": "min 69.08ms, stddev 11.38ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1847.43,
            "unit": "ms",
            "extra": "min 1790.42ms, stddev 154.7ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1257.36,
            "unit": "ms",
            "extra": "min 1238.36ms, stddev 66.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1035.66,
            "unit": "ms",
            "extra": "min 1024.87ms, stddev 5.31ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1033.49,
            "unit": "ms",
            "extra": "min 1028.3ms, stddev 6.34ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1141.68,
            "unit": "ms",
            "extra": "min 1133.85ms, stddev 6.15ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1022.12,
            "unit": "ms",
            "extra": "min 1014.1ms, stddev 11.48ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 39.34,
            "unit": "ms",
            "extra": "min 39.09ms, stddev 2.51ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.59,
            "unit": "ms",
            "extra": "min 2.37ms, stddev 0.46ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.04,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1567.24,
            "unit": "ms",
            "extra": "min 1549.62ms, stddev 23.88ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 723.22,
            "unit": "ms",
            "extra": "min 719.93ms, stddev 23.03ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
        "date": 1795165314245,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2112.27,
            "unit": "ms",
            "extra": "min 2100.58ms, stddev 1752.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1327.51,
            "unit": "ms",
            "extra": "min 1313.42ms, stddev 432.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.62,
            "unit": "ms",
            "extra": "min 6.51ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.58,
            "unit": "ms",
            "extra": "min 40.84ms, stddev 0.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.58,
            "unit": "ms",
            "extra": "min 2.44ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.16,
            "unit": "ms",
            "extra": "min 2.14ms, stddev 0.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 126.52,
            "unit": "ms",
            "extra": "min 124.95ms, stddev 0.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.64,
            "unit": "ms",
            "extra": "min 84.6ms, stddev 1.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2111.09,
            "unit": "ms",
            "extra": "min 2101.47ms, stddev 29.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1391.96,
            "unit": "ms",
            "extra": "min 1384.19ms, stddev 17.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1043.96,
            "unit": "ms",
            "extra": "min 1041.43ms, stddev 3.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1043.72,
            "unit": "ms",
            "extra": "min 1040.39ms, stddev 3.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1151.03,
            "unit": "ms",
            "extra": "min 1147.49ms, stddev 4.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1030.77,
            "unit": "ms",
            "extra": "min 1028.48ms, stddev 3.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.27,
            "unit": "ms",
            "extra": "min 40.8ms, stddev 0.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1635.77,
            "unit": "ms",
            "extra": "min 1624.0ms, stddev 6.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 797.57,
            "unit": "ms",
            "extra": "min 795.32ms, stddev 4.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1795250606254,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1907.29,
            "unit": "ms",
            "extra": "min 1790.84ms, stddev 1565.78ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1470.03,
            "unit": "ms",
            "extra": "min 1174.41ms, stddev 368.15ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.2,
            "unit": "ms",
            "extra": "min 5.98ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.52,
            "unit": "ms",
            "extra": "min 38.67ms, stddev 0.78ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.55,
            "unit": "ms",
            "extra": "min 2.5ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 2.0ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 104.07,
            "unit": "ms",
            "extra": "min 101.73ms, stddev 25.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 70.83,
            "unit": "ms",
            "extra": "min 67.88ms, stddev 36.81ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1800.54,
            "unit": "ms",
            "extra": "min 1792.36ms, stddev 23.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1241.85,
            "unit": "ms",
            "extra": "min 1234.8ms, stddev 5.96ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1030.77,
            "unit": "ms",
            "extra": "min 1028.21ms, stddev 1.59ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1029.57,
            "unit": "ms",
            "extra": "min 1022.5ms, stddev 5.4ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1133.89,
            "unit": "ms",
            "extra": "min 1130.44ms, stddev 7.59ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1017.79,
            "unit": "ms",
            "extra": "min 1014.7ms, stddev 2.4ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 38.73,
            "unit": "ms",
            "extra": "min 38.65ms, stddev 0.46ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 2.34ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.09,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1551.94,
            "unit": "ms",
            "extra": "min 1547.43ms, stddev 5.46ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 719.94,
            "unit": "ms",
            "extra": "min 717.91ms, stddev 1.35ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
        "date": 1795336888752,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1963.12,
            "unit": "ms",
            "extra": "min 1936.51ms, stddev 1633.9ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1231.85,
            "unit": "ms",
            "extra": "min 1224.83ms, stddev 412.86ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.78,
            "unit": "ms",
            "extra": "min 6.69ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 42.35,
            "unit": "ms",
            "extra": "min 41.74ms, stddev 1.24ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.68,
            "unit": "ms",
            "extra": "min 2.57ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 111.17,
            "unit": "ms",
            "extra": "min 109.57ms, stddev 8.14ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 72.35,
            "unit": "ms",
            "extra": "min 71.57ms, stddev 12.56ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1950.08,
            "unit": "ms",
            "extra": "min 1898.75ms, stddev 38.72ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1297.45,
            "unit": "ms",
            "extra": "min 1287.09ms, stddev 15.44ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1058.69,
            "unit": "ms",
            "extra": "min 1056.2ms, stddev 2.07ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1060.34,
            "unit": "ms",
            "extra": "min 1056.13ms, stddev 2.62ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1167.36,
            "unit": "ms",
            "extra": "min 1163.15ms, stddev 2.42ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1048.07,
            "unit": "ms",
            "extra": "min 1041.62ms, stddev 4.26ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.67,
            "unit": "ms",
            "extra": "min 41.41ms, stddev 0.74ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.6,
            "unit": "ms",
            "extra": "min 2.47ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1596.02,
            "unit": "ms",
            "extra": "min 1592.36ms, stddev 4.67ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 756.17,
            "unit": "ms",
            "extra": "min 745.97ms, stddev 8.27ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
        "date": 1795426725384,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1687.57,
            "unit": "ms",
            "extra": "min 1669.6ms, stddev 1394.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1022.21,
            "unit": "ms",
            "extra": "min 1003.31ms, stddev 373.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.89,
            "unit": "ms",
            "extra": "min 4.83ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33.29,
            "unit": "ms",
            "extra": "min 32.75ms, stddev 0.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.85,
            "unit": "ms",
            "extra": "min 1.81ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.56,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 87.21,
            "unit": "ms",
            "extra": "min 86.99ms, stddev 7.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.62,
            "unit": "ms",
            "extra": "min 57.88ms, stddev 8.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1686.09,
            "unit": "ms",
            "extra": "min 1635.48ms, stddev 28.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1065.31,
            "unit": "ms",
            "extra": "min 1063.61ms, stddev 124.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 885.86,
            "unit": "ms",
            "extra": "min 885.43ms, stddev 1.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 886.96,
            "unit": "ms",
            "extra": "min 884.38ms, stddev 2.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 968.95,
            "unit": "ms",
            "extra": "min 966.57ms, stddev 3.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 876.99,
            "unit": "ms",
            "extra": "min 874.0ms, stddev 2.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 33.44,
            "unit": "ms",
            "extra": "min 32.99ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.93,
            "unit": "ms",
            "extra": "min 1.9ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.66,
            "unit": "ms",
            "extra": "min 1.58ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1336.39,
            "unit": "ms",
            "extra": "min 1332.99ms, stddev 3.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 648.68,
            "unit": "ms",
            "extra": "min 646.4ms, stddev 28.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1795519983001,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1955.53,
            "unit": "ms",
            "extra": "min 1885.67ms, stddev 1569.52ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1283.83,
            "unit": "ms",
            "extra": "min 1219.42ms, stddev 400.99ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.45,
            "unit": "ms",
            "extra": "min 6.33ms, stddev 0.47ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.93,
            "unit": "ms",
            "extra": "min 40.58ms, stddev 0.32ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.72,
            "unit": "ms",
            "extra": "min 2.49ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.28,
            "unit": "ms",
            "extra": "min 2.1ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 109.25,
            "unit": "ms",
            "extra": "min 106.76ms, stddev 9.81ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 71.99,
            "unit": "ms",
            "extra": "min 69.58ms, stddev 26.54ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1899.57,
            "unit": "ms",
            "extra": "min 1853.22ms, stddev 23.3ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1284.6,
            "unit": "ms",
            "extra": "min 1276.56ms, stddev 8.75ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1064.17,
            "unit": "ms",
            "extra": "min 1063.48ms, stddev 8.04ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1067.91,
            "unit": "ms",
            "extra": "min 1065.29ms, stddev 8.77ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1174.14,
            "unit": "ms",
            "extra": "min 1171.56ms, stddev 9.14ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1058.36,
            "unit": "ms",
            "extra": "min 1056.82ms, stddev 7.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.23,
            "unit": "ms",
            "extra": "min 40.75ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.52,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.23ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 1.92ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1610.91,
            "unit": "ms",
            "extra": "min 1605.35ms, stddev 2.59ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 731.23,
            "unit": "ms",
            "extra": "min 721.59ms, stddev 4.71ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
        "date": 1795601989281,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2142.65,
            "unit": "ms",
            "extra": "min 2102.24ms, stddev 1724.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1376.09,
            "unit": "ms",
            "extra": "min 1321.34ms, stddev 417.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.54,
            "unit": "ms",
            "extra": "min 6.47ms, stddev 0.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.54,
            "unit": "ms",
            "extra": "min 41.28ms, stddev 0.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.48,
            "unit": "ms",
            "extra": "min 2.42ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 2.08ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 125.52,
            "unit": "ms",
            "extra": "min 123.88ms, stddev 1.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 85.29,
            "unit": "ms",
            "extra": "min 84.42ms, stddev 0.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2105.5,
            "unit": "ms",
            "extra": "min 2102.34ms, stddev 23.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1393.21,
            "unit": "ms",
            "extra": "min 1387.54ms, stddev 23.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1049.3,
            "unit": "ms",
            "extra": "min 1045.54ms, stddev 4.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1050.55,
            "unit": "ms",
            "extra": "min 1048.61ms, stddev 1.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1162.11,
            "unit": "ms",
            "extra": "min 1154.67ms, stddev 5.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1037.92,
            "unit": "ms",
            "extra": "min 1032.12ms, stddev 3.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.16,
            "unit": "ms",
            "extra": "min 40.8ms, stddev 0.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.6,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.12,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1642.61,
            "unit": "ms",
            "extra": "min 1638.98ms, stddev 3.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 804.47,
            "unit": "ms",
            "extra": "min 794.74ms, stddev 5.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1795687175198,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2104.1,
            "unit": "ms",
            "extra": "min 2082.02ms, stddev 1710.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1305.6,
            "unit": "ms",
            "extra": "min 1300.38ms, stddev 435.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.57,
            "unit": "ms",
            "extra": "min 6.36ms, stddev 0.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.96,
            "unit": "ms",
            "extra": "min 40.26ms, stddev 1.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.46,
            "unit": "ms",
            "extra": "min 2.42ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.08ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 122.64,
            "unit": "ms",
            "extra": "min 121.74ms, stddev 1.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.97,
            "unit": "ms",
            "extra": "min 81.31ms, stddev 48.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2098.79,
            "unit": "ms",
            "extra": "min 2051.62ms, stddev 42.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1380.53,
            "unit": "ms",
            "extra": "min 1373.69ms, stddev 9.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1048.03,
            "unit": "ms",
            "extra": "min 1045.47ms, stddev 3.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1048.43,
            "unit": "ms",
            "extra": "min 1045.54ms, stddev 1.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1156.72,
            "unit": "ms",
            "extra": "min 1151.95ms, stddev 4.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1035.47,
            "unit": "ms",
            "extra": "min 1031.13ms, stddev 3.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.91,
            "unit": "ms",
            "extra": "min 40.76ms, stddev 1.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.46,
            "unit": "ms",
            "extra": "min 2.33ms, stddev 0.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1635.08,
            "unit": "ms",
            "extra": "min 1632.63ms, stddev 6.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 779.06,
            "unit": "ms",
            "extra": "min 773.38ms, stddev 3.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1795773818993,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2213.71,
            "unit": "ms",
            "extra": "min 2160.82ms, stddev 1781.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1350.94,
            "unit": "ms",
            "extra": "min 1348.88ms, stddev 465.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 7.02,
            "unit": "ms",
            "extra": "min 6.88ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 44.51,
            "unit": "ms",
            "extra": "min 42.95ms, stddev 1.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.58,
            "unit": "ms",
            "extra": "min 2.49ms, stddev 0.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.17,
            "unit": "ms",
            "extra": "min 2.12ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 130.96,
            "unit": "ms",
            "extra": "min 130.67ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 88.31,
            "unit": "ms",
            "extra": "min 87.22ms, stddev 1.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2168.24,
            "unit": "ms",
            "extra": "min 2156.59ms, stddev 26.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1440.7,
            "unit": "ms",
            "extra": "min 1411.59ms, stddev 15.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1053.76,
            "unit": "ms",
            "extra": "min 1050.91ms, stddev 2.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1054.12,
            "unit": "ms",
            "extra": "min 1051.19ms, stddev 2.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1162.02,
            "unit": "ms",
            "extra": "min 1157.95ms, stddev 2.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1040.58,
            "unit": "ms",
            "extra": "min 1039.67ms, stddev 1.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 45.06,
            "unit": "ms",
            "extra": "min 43.53ms, stddev 1.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.7,
            "unit": "ms",
            "extra": "min 2.52ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.27,
            "unit": "ms",
            "extra": "min 2.15ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1645.32,
            "unit": "ms",
            "extra": "min 1643.35ms, stddev 2.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 813.83,
            "unit": "ms",
            "extra": "min 808.02ms, stddev 3.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1795857633360,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1529.99,
            "unit": "ms",
            "extra": "min 1458.6ms, stddev 1433.18ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1059.25,
            "unit": "ms",
            "extra": "min 989.34ms, stddev 350.1ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.08,
            "unit": "ms",
            "extra": "min 4.82ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 31.7,
            "unit": "ms",
            "extra": "min 30.43ms, stddev 1.33ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.69,
            "unit": "ms",
            "extra": "min 1.64ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 83.37,
            "unit": "ms",
            "extra": "min 80.96ms, stddev 29.48ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 57.53,
            "unit": "ms",
            "extra": "min 56.09ms, stddev 27.55ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1584.59,
            "unit": "ms",
            "extra": "min 1529.43ms, stddev 197.38ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1172.89,
            "unit": "ms",
            "extra": "min 1044.01ms, stddev 130.99ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 870.29,
            "unit": "ms",
            "extra": "min 864.61ms, stddev 10.0ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 858.94,
            "unit": "ms",
            "extra": "min 850.36ms, stddev 21.47ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 948.61,
            "unit": "ms",
            "extra": "min 928.05ms, stddev 24.54ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 851.51,
            "unit": "ms",
            "extra": "min 843.87ms, stddev 20.0ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.29,
            "unit": "ms",
            "extra": "min 31.12ms, stddev 1.17ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.69,
            "unit": "ms",
            "extra": "min 1.57ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1292.81,
            "unit": "ms",
            "extra": "min 1280.53ms, stddev 30.79ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 612.86,
            "unit": "ms",
            "extra": "min 602.99ms, stddev 12.52ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) 6973P-C\", \"logical_cpus\": 4}"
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
        "date": 1795943694715,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1226.78,
            "unit": "ms",
            "extra": "min 1173.43ms, stddev 1072.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 808.01,
            "unit": "ms",
            "extra": "min 771.12ms, stddev 280.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.52,
            "unit": "ms",
            "extra": "min 3.47ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 24.11,
            "unit": "ms",
            "extra": "min 23.08ms, stddev 0.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.41,
            "unit": "ms",
            "extra": "min 1.25ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.15,
            "unit": "ms",
            "extra": "min 0.99ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 61.26,
            "unit": "ms",
            "extra": "min 60.16ms, stddev 1.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 39.6,
            "unit": "ms",
            "extra": "min 38.67ms, stddev 1.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1175.22,
            "unit": "ms",
            "extra": "min 1174.67ms, stddev 27.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 792.08,
            "unit": "ms",
            "extra": "min 774.55ms, stddev 46.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 597.18,
            "unit": "ms",
            "extra": "min 590.22ms, stddev 9.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 592.67,
            "unit": "ms",
            "extra": "min 590.14ms, stddev 3.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 652.09,
            "unit": "ms",
            "extra": "min 649.81ms, stddev 4.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 591.9,
            "unit": "ms",
            "extra": "min 586.92ms, stddev 8.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 23.48,
            "unit": "ms",
            "extra": "min 23.19ms, stddev 0.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.32,
            "unit": "ms",
            "extra": "min 1.25ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.07,
            "unit": "ms",
            "extra": "min 0.99ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 891.02,
            "unit": "ms",
            "extra": "min 880.7ms, stddev 13.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 427.69,
            "unit": "ms",
            "extra": "min 419.83ms, stddev 6.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1796034419958,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1634.56,
            "unit": "ms",
            "extra": "min 1632.55ms, stddev 1361.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1145.14,
            "unit": "ms",
            "extra": "min 1004.18ms, stddev 381.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.1,
            "unit": "ms",
            "extra": "min 4.85ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33.23,
            "unit": "ms",
            "extra": "min 32.51ms, stddev 0.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.52ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.1,
            "unit": "ms",
            "extra": "min 84.9ms, stddev 36.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.87,
            "unit": "ms",
            "extra": "min 58.16ms, stddev 9.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1634.46,
            "unit": "ms",
            "extra": "min 1633.97ms, stddev 10.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1065.53,
            "unit": "ms",
            "extra": "min 1062.84ms, stddev 41.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 882.23,
            "unit": "ms",
            "extra": "min 879.33ms, stddev 2.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 883.74,
            "unit": "ms",
            "extra": "min 880.81ms, stddev 2.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 966.17,
            "unit": "ms",
            "extra": "min 963.88ms, stddev 2.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 869.8,
            "unit": "ms",
            "extra": "min 868.26ms, stddev 1.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.73,
            "unit": "ms",
            "extra": "min 32.54ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.91,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.58ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1329.81,
            "unit": "ms",
            "extra": "min 1325.45ms, stddev 3.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 641.33,
            "unit": "ms",
            "extra": "min 638.85ms, stddev 81.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1796147998209,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1383.36,
            "unit": "ms",
            "extra": "min 1369.57ms, stddev 1156.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 827.91,
            "unit": "ms",
            "extra": "min 816.68ms, stddev 289.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.6,
            "unit": "ms",
            "extra": "min 4.06ms, stddev 0.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 29.31,
            "unit": "ms",
            "extra": "min 27.47ms, stddev 1.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.79,
            "unit": "ms",
            "extra": "min 1.61ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.32,
            "unit": "ms",
            "extra": "min 1.15ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 71.31,
            "unit": "ms",
            "extra": "min 64.41ms, stddev 3.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 47.48,
            "unit": "ms",
            "extra": "min 43.27ms, stddev 2.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1381.99,
            "unit": "ms",
            "extra": "min 1380.62ms, stddev 70.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 893.97,
            "unit": "ms",
            "extra": "min 858.5ms, stddev 181.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 640.08,
            "unit": "ms",
            "extra": "min 625.33ms, stddev 8.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 641.41,
            "unit": "ms",
            "extra": "min 629.78ms, stddev 5.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 702.85,
            "unit": "ms",
            "extra": "min 700.66ms, stddev 4.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 636.06,
            "unit": "ms",
            "extra": "min 626.68ms, stddev 9.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 28.37,
            "unit": "ms",
            "extra": "min 26.03ms, stddev 1.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.81,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.34,
            "unit": "ms",
            "extra": "min 1.23ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 953.92,
            "unit": "ms",
            "extra": "min 950.83ms, stddev 5.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 462.29,
            "unit": "ms",
            "extra": "min 459.05ms, stddev 5.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1796253378373,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1719.6,
            "unit": "ms",
            "extra": "min 1686.06ms, stddev 1423.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1069.04,
            "unit": "ms",
            "extra": "min 1021.8ms, stddev 383.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.09,
            "unit": "ms",
            "extra": "min 4.96ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33.27,
            "unit": "ms",
            "extra": "min 32.6ms, stddev 0.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.93,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.65,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.84,
            "unit": "ms",
            "extra": "min 86.7ms, stddev 8.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 60.17,
            "unit": "ms",
            "extra": "min 58.78ms, stddev 9.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1736.67,
            "unit": "ms",
            "extra": "min 1684.84ms, stddev 28.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1115.21,
            "unit": "ms",
            "extra": "min 1100.47ms, stddev 9.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 903.64,
            "unit": "ms",
            "extra": "min 889.42ms, stddev 25.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 912.19,
            "unit": "ms",
            "extra": "min 888.44ms, stddev 24.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1012.43,
            "unit": "ms",
            "extra": "min 977.9ms, stddev 28.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 910.52,
            "unit": "ms",
            "extra": "min 887.05ms, stddev 26.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 34.43,
            "unit": "ms",
            "extra": "min 33.6ms, stddev 0.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.93ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.63ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1388.35,
            "unit": "ms",
            "extra": "min 1351.31ms, stddev 20.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 655.92,
            "unit": "ms",
            "extra": "min 644.04ms, stddev 8.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1796351318092,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1278.4,
            "unit": "ms",
            "extra": "min 1277.47ms, stddev 1236.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 771.39,
            "unit": "ms",
            "extra": "min 751.08ms, stddev 306.84ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.7,
            "unit": "ms",
            "extra": "min 3.64ms, stddev 0.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 25.86,
            "unit": "ms",
            "extra": "min 24.98ms, stddev 1.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.54,
            "unit": "ms",
            "extra": "min 1.48ms, stddev 0.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.16,
            "unit": "ms",
            "extra": "min 1.05ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 62.16,
            "unit": "ms",
            "extra": "min 61.08ms, stddev 3.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 42.28,
            "unit": "ms",
            "extra": "min 41.32ms, stddev 1.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1278.51,
            "unit": "ms",
            "extra": "min 1226.38ms, stddev 51.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 795.39,
            "unit": "ms",
            "extra": "min 775.94ms, stddev 38.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 605.36,
            "unit": "ms",
            "extra": "min 601.74ms, stddev 10.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 606.11,
            "unit": "ms",
            "extra": "min 595.7ms, stddev 8.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 660.17,
            "unit": "ms",
            "extra": "min 655.55ms, stddev 4.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 594.75,
            "unit": "ms",
            "extra": "min 589.18ms, stddev 9.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 26.18,
            "unit": "ms",
            "extra": "min 25.48ms, stddev 0.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.51,
            "unit": "ms",
            "extra": "min 1.43ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.14,
            "unit": "ms",
            "extra": "min 1.08ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 896.85,
            "unit": "ms",
            "extra": "min 894.83ms, stddev 10.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 429.35,
            "unit": "ms",
            "extra": "min 422.95ms, stddev 6.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1796463765226,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1895.64,
            "unit": "ms",
            "extra": "min 1844.98ms, stddev 1534.65ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1245.83,
            "unit": "ms",
            "extra": "min 1243.15ms, stddev 388.83ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.12,
            "unit": "ms",
            "extra": "min 6.07ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.16,
            "unit": "ms",
            "extra": "min 39.64ms, stddev 0.61ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.4,
            "unit": "ms",
            "extra": "min 2.35ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.9,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 109.62,
            "unit": "ms",
            "extra": "min 108.89ms, stddev 11.28ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 72.99,
            "unit": "ms",
            "extra": "min 72.75ms, stddev 57.53ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1848.13,
            "unit": "ms",
            "extra": "min 1845.44ms, stddev 31.08ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1314.1,
            "unit": "ms",
            "extra": "min 1312.72ms, stddev 6.89ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1059.72,
            "unit": "ms",
            "extra": "min 1057.05ms, stddev 1.72ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1060.43,
            "unit": "ms",
            "extra": "min 1058.23ms, stddev 3.02ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1166.15,
            "unit": "ms",
            "extra": "min 1163.99ms, stddev 1.36ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1050.23,
            "unit": "ms",
            "extra": "min 1046.94ms, stddev 1.97ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.39,
            "unit": "ms",
            "extra": "min 39.91ms, stddev 0.39ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.29ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.99,
            "unit": "ms",
            "extra": "min 1.86ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1623.12,
            "unit": "ms",
            "extra": "min 1621.51ms, stddev 2.73ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 720.35,
            "unit": "ms",
            "extra": "min 717.83ms, stddev 2.67ms\nmachine: {\"cpu_model\": \"Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz\", \"logical_cpus\": 4}"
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
        "date": 1796548931577,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1364.97,
            "unit": "ms",
            "extra": "min 1284.4ms, stddev 1364.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 825.8,
            "unit": "ms",
            "extra": "min 807.85ms, stddev 265.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.42,
            "unit": "ms",
            "extra": "min 3.89ms, stddev 0.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 27.68,
            "unit": "ms",
            "extra": "min 26.03ms, stddev 1.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.56,
            "unit": "ms",
            "extra": "min 1.38ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.19,
            "unit": "ms",
            "extra": "min 1.15ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 68.11,
            "unit": "ms",
            "extra": "min 65.82ms, stddev 1.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 47.14,
            "unit": "ms",
            "extra": "min 46.14ms, stddev 1.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1338.19,
            "unit": "ms",
            "extra": "min 1329.75ms, stddev 44.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 869.17,
            "unit": "ms",
            "extra": "min 799.22ms, stddev 141.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 625.12,
            "unit": "ms",
            "extra": "min 610.18ms, stddev 9.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 640.94,
            "unit": "ms",
            "extra": "min 593.16ms, stddev 29.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 678.24,
            "unit": "ms",
            "extra": "min 654.99ms, stddev 22.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 625.88,
            "unit": "ms",
            "extra": "min 604.28ms, stddev 11.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 26.66,
            "unit": "ms",
            "extra": "min 24.22ms, stddev 1.62ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.68,
            "unit": "ms",
            "extra": "min 1.44ms, stddev 0.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.27,
            "unit": "ms",
            "extra": "min 1.15ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 935.85,
            "unit": "ms",
            "extra": "min 899.44ms, stddev 36.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 487.61,
            "unit": "ms",
            "extra": "min 449.62ms, stddev 33.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1796639170362,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1743.02,
            "unit": "ms",
            "extra": "min 1725.95ms, stddev 1384.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1089.08,
            "unit": "ms",
            "extra": "min 1037.81ms, stddev 374.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.29,
            "unit": "ms",
            "extra": "min 5.01ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 34.44,
            "unit": "ms",
            "extra": "min 33.87ms, stddev 1.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.96ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.65,
            "unit": "ms",
            "extra": "min 1.64ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 90.49,
            "unit": "ms",
            "extra": "min 88.0ms, stddev 3.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 62.13,
            "unit": "ms",
            "extra": "min 59.34ms, stddev 58.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1689.71,
            "unit": "ms",
            "extra": "min 1637.03ms, stddev 82.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1117.9,
            "unit": "ms",
            "extra": "min 1070.9ms, stddev 123.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 895.6,
            "unit": "ms",
            "extra": "min 891.65ms, stddev 3.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 897.37,
            "unit": "ms",
            "extra": "min 893.25ms, stddev 3.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 979.74,
            "unit": "ms",
            "extra": "min 973.62ms, stddev 3.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 883.43,
            "unit": "ms",
            "extra": "min 881.72ms, stddev 1.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 35.88,
            "unit": "ms",
            "extra": "min 34.86ms, stddev 1.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.25,
            "unit": "ms",
            "extra": "min 2.2ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.76,
            "unit": "ms",
            "extra": "min 1.72ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1353.58,
            "unit": "ms",
            "extra": "min 1345.5ms, stddev 5.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 654.47,
            "unit": "ms",
            "extra": "min 651.53ms, stddev 16.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1796732262814,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1689.95,
            "unit": "ms",
            "extra": "min 1669.77ms, stddev 1408.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1016.77,
            "unit": "ms",
            "extra": "min 1005.27ms, stddev 370.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.96,
            "unit": "ms",
            "extra": "min 4.86ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 34.7,
            "unit": "ms",
            "extra": "min 33.13ms, stddev 1.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.91,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.53ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 88.4,
            "unit": "ms",
            "extra": "min 85.65ms, stddev 8.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 59.38,
            "unit": "ms",
            "extra": "min 59.0ms, stddev 38.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1688.37,
            "unit": "ms",
            "extra": "min 1636.84ms, stddev 23.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1077.13,
            "unit": "ms",
            "extra": "min 1064.62ms, stddev 9.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 897.46,
            "unit": "ms",
            "extra": "min 892.99ms, stddev 3.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 897.42,
            "unit": "ms",
            "extra": "min 891.08ms, stddev 3.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 981.79,
            "unit": "ms",
            "extra": "min 976.74ms, stddev 2.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 882.23,
            "unit": "ms",
            "extra": "min 881.15ms, stddev 3.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 34.14,
            "unit": "ms",
            "extra": "min 33.51ms, stddev 0.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.01,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.67,
            "unit": "ms",
            "extra": "min 1.61ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1347.26,
            "unit": "ms",
            "extra": "min 1343.03ms, stddev 4.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 650.26,
            "unit": "ms",
            "extra": "min 643.88ms, stddev 3.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1796822838511,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1688.81,
            "unit": "ms",
            "extra": "min 1636.71ms, stddev 1335.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1026.5,
            "unit": "ms",
            "extra": "min 999.32ms, stddev 368.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.97,
            "unit": "ms",
            "extra": "min 4.86ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.8,
            "unit": "ms",
            "extra": "min 32.68ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.8ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.53ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.69,
            "unit": "ms",
            "extra": "min 86.2ms, stddev 63.79ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 60.11,
            "unit": "ms",
            "extra": "min 58.3ms, stddev 9.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1636.59,
            "unit": "ms",
            "extra": "min 1633.49ms, stddev 110.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1121.31,
            "unit": "ms",
            "extra": "min 1069.1ms, stddev 215.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 887.76,
            "unit": "ms",
            "extra": "min 882.07ms, stddev 3.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 885.29,
            "unit": "ms",
            "extra": "min 880.15ms, stddev 2.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 968.78,
            "unit": "ms",
            "extra": "min 966.98ms, stddev 1.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 874.17,
            "unit": "ms",
            "extra": "min 870.04ms, stddev 5.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.67,
            "unit": "ms",
            "extra": "min 32.59ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.9,
            "unit": "ms",
            "extra": "min 1.84ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.56ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1334.41,
            "unit": "ms",
            "extra": "min 1330.91ms, stddev 4.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 663.16,
            "unit": "ms",
            "extra": "min 624.76ms, stddev 98.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "80f4b06281ddc5a60bcdacc6df225ee87a2b676f",
          "message": "Merge pull request #13854 from yabirgb/fix_windows_action_failure\n\nUse Windows-safe timestamps in month key test",
          "timestamp": "2026-12-10T15:20:41Z",
          "url": "https://github.com/rotki/rotki/commit/80f4b06281ddc5a60bcdacc6df225ee87a2b676f"
        },
        "date": 1796918144159,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2105.09,
            "unit": "ms",
            "extra": "min 2084.54ms, stddev 1756.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1347.31,
            "unit": "ms",
            "extra": "min 1306.25ms, stddev 419.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.5,
            "unit": "ms",
            "extra": "min 6.33ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.34,
            "unit": "ms",
            "extra": "min 40.66ms, stddev 2.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.51,
            "unit": "ms",
            "extra": "min 2.44ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.12ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.13,
            "unit": "ms",
            "extra": "min 122.93ms, stddev 3.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 82.96,
            "unit": "ms",
            "extra": "min 80.93ms, stddev 3.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2103.88,
            "unit": "ms",
            "extra": "min 2100.54ms, stddev 28.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1388.83,
            "unit": "ms",
            "extra": "min 1372.88ms, stddev 27.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1056.67,
            "unit": "ms",
            "extra": "min 1051.71ms, stddev 5.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1058.91,
            "unit": "ms",
            "extra": "min 1050.93ms, stddev 3.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1164.37,
            "unit": "ms",
            "extra": "min 1163.74ms, stddev 2.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1038.99,
            "unit": "ms",
            "extra": "min 1038.21ms, stddev 1.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.26,
            "unit": "ms",
            "extra": "min 41.08ms, stddev 1.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1631.18,
            "unit": "ms",
            "extra": "min 1624.68ms, stddev 6.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 775.14,
            "unit": "ms",
            "extra": "min 773.64ms, stddev 0.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "80f4b06281ddc5a60bcdacc6df225ee87a2b676f",
          "message": "Merge pull request #13854 from yabirgb/fix_windows_action_failure\n\nUse Windows-safe timestamps in month key test",
          "timestamp": "2026-12-10T15:20:41Z",
          "url": "https://github.com/rotki/rotki/commit/80f4b06281ddc5a60bcdacc6df225ee87a2b676f"
        },
        "date": 1796918404309,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2105.09,
            "unit": "ms",
            "extra": "min 2084.54ms, stddev 1756.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1347.31,
            "unit": "ms",
            "extra": "min 1306.25ms, stddev 419.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.5,
            "unit": "ms",
            "extra": "min 6.33ms, stddev 0.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.34,
            "unit": "ms",
            "extra": "min 40.66ms, stddev 2.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.51,
            "unit": "ms",
            "extra": "min 2.44ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.13,
            "unit": "ms",
            "extra": "min 2.12ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.13,
            "unit": "ms",
            "extra": "min 122.93ms, stddev 3.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 82.96,
            "unit": "ms",
            "extra": "min 80.93ms, stddev 3.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2103.88,
            "unit": "ms",
            "extra": "min 2100.54ms, stddev 28.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1388.83,
            "unit": "ms",
            "extra": "min 1372.88ms, stddev 27.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1056.67,
            "unit": "ms",
            "extra": "min 1051.71ms, stddev 5.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1058.91,
            "unit": "ms",
            "extra": "min 1050.93ms, stddev 3.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1164.37,
            "unit": "ms",
            "extra": "min 1163.74ms, stddev 2.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1038.99,
            "unit": "ms",
            "extra": "min 1038.21ms, stddev 1.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.26,
            "unit": "ms",
            "extra": "min 41.08ms, stddev 1.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 2.04ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1631.18,
            "unit": "ms",
            "extra": "min 1624.68ms, stddev 6.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 775.14,
            "unit": "ms",
            "extra": "min 773.64ms, stddev 0.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "2409ad965ff7afa4c6ac9d7334a4f0741a0b6a45",
          "message": "Merge pull request #13862 from yabirgb/fix/evm-decoders-negative-amounts-and-crosscurve\n\nFix ParaSwap negative spend and CrossCurve bridge matching",
          "timestamp": "2026-12-11T16:21:04Z",
          "url": "https://github.com/rotki/rotki/commit/2409ad965ff7afa4c6ac9d7334a4f0741a0b6a45"
        },
        "date": 1797008549962,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1845.86,
            "unit": "ms",
            "extra": "min 1795.22ms, stddev 1553.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1220,
            "unit": "ms",
            "extra": "min 1110.0ms, stddev 361.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.59,
            "unit": "ms",
            "extra": "min 5.17ms, stddev 0.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 38.1,
            "unit": "ms",
            "extra": "min 36.4ms, stddev 1.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.11,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.74,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 97.16,
            "unit": "ms",
            "extra": "min 94.59ms, stddev 65.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 65.85,
            "unit": "ms",
            "extra": "min 64.54ms, stddev 11.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1846.65,
            "unit": "ms",
            "extra": "min 1793.9ms, stddev 56.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1174.28,
            "unit": "ms",
            "extra": "min 1099.8ms, stddev 124.88ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 964.12,
            "unit": "ms",
            "extra": "min 902.83ms, stddev 33.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 949.73,
            "unit": "ms",
            "extra": "min 912.16ms, stddev 24.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1065.09,
            "unit": "ms",
            "extra": "min 1002.38ms, stddev 36.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 941.18,
            "unit": "ms",
            "extra": "min 902.73ms, stddev 32.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 39.43,
            "unit": "ms",
            "extra": "min 38.13ms, stddev 1.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.53,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.34ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.81,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1389.19,
            "unit": "ms",
            "extra": "min 1384.25ms, stddev 49.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 695.54,
            "unit": "ms",
            "extra": "min 669.55ms, stddev 48.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1797091222276,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1383.42,
            "unit": "ms",
            "extra": "min 1380.68ms, stddev 1501.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 821.72,
            "unit": "ms",
            "extra": "min 804.43ms, stddev 305.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.15,
            "unit": "ms",
            "extra": "min 4.02ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 29.4,
            "unit": "ms",
            "extra": "min 28.03ms, stddev 0.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.7,
            "unit": "ms",
            "extra": "min 1.52ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.24,
            "unit": "ms",
            "extra": "min 1.16ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 70.53,
            "unit": "ms",
            "extra": "min 66.92ms, stddev 1.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 44.83,
            "unit": "ms",
            "extra": "min 44.25ms, stddev 0.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1382,
            "unit": "ms",
            "extra": "min 1380.87ms, stddev 0.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 849.73,
            "unit": "ms",
            "extra": "min 833.48ms, stddev 29.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 634.9,
            "unit": "ms",
            "extra": "min 626.86ms, stddev 4.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 629.2,
            "unit": "ms",
            "extra": "min 626.68ms, stddev 2.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 694.23,
            "unit": "ms",
            "extra": "min 686.94ms, stddev 3.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 620.24,
            "unit": "ms",
            "extra": "min 616.27ms, stddev 3.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 28.86,
            "unit": "ms",
            "extra": "min 26.95ms, stddev 1.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.45ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.22,
            "unit": "ms",
            "extra": "min 1.11ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 945.5,
            "unit": "ms",
            "extra": "min 939.8ms, stddev 8.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 458.24,
            "unit": "ms",
            "extra": "min 447.96ms, stddev 5.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
        "date": 1797173840507,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1876.74,
            "unit": "ms",
            "extra": "min 1844.3ms, stddev 1611.63ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1219.07,
            "unit": "ms",
            "extra": "min 1203.01ms, stddev 455.29ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.12,
            "unit": "ms",
            "extra": "min 6.1ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.6,
            "unit": "ms",
            "extra": "min 40.15ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.58,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.1,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 105.1,
            "unit": "ms",
            "extra": "min 103.96ms, stddev 6.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 69.7,
            "unit": "ms",
            "extra": "min 68.11ms, stddev 32.04ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1845.9,
            "unit": "ms",
            "extra": "min 1843.48ms, stddev 5.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1268.76,
            "unit": "ms",
            "extra": "min 1256.73ms, stddev 12.1ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1051.21,
            "unit": "ms",
            "extra": "min 1046.53ms, stddev 4.7ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1049.75,
            "unit": "ms",
            "extra": "min 1045.74ms, stddev 4.52ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1160.54,
            "unit": "ms",
            "extra": "min 1151.83ms, stddev 4.69ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1037.91,
            "unit": "ms",
            "extra": "min 1030.56ms, stddev 6.71ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.05,
            "unit": "ms",
            "extra": "min 39.56ms, stddev 0.71ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.5,
            "unit": "ms",
            "extra": "min 2.4ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.05,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1586.29,
            "unit": "ms",
            "extra": "min 1575.11ms, stddev 6.58ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 745.57,
            "unit": "ms",
            "extra": "min 741.21ms, stddev 3.47ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
          "id": "8493362418b035d1874c06ff8934d4c95051afd3",
          "message": "refactor(frontend): use the data table toolbar and status slots\n\n@rotki/ui-library 3.6.0 gives RuiDataTable toolbar and status slots\nthat render inside its outline, which is what TableFrame existed for.\nTables that TableFrame wrapped directly now take their controls in\n#toolbar, their failure strips and notices in #status, and outlined\nfor the framed look. Seven single-use table components forward a\ntoolbar slot, so their pages drop the frame too.\n\nTableFrame stays where its content is not one RuiDataTable it can\nreplace: the calendar grid, the bank balances body, ModuleSelector (a\nRuiTable), the P&L applied rules card whose table collapses under its\ntoolbar, and the frames around AssetBalances (shared by seven screens,\nswapped for a skeleton in LocationAssets and for the Binance savings\nview on the exchange page), AccountBalancesTable (shared, with a\ndetails drawer in the frame) and AccountingRuleTable (shared).\n\nSpecs whose table stubs did not render the new slots now do. AGENTS.md\nand the UI polish checklist describe the slots instead of TableFrame.\n\nLLM-Model: anthropic/claude-opus-5-5\nHarness: Claude Code 2.1.341",
          "timestamp": "2026-12-11T14:10:17Z",
          "url": "https://github.com/rotki/rotki/commit/8493362418b035d1874c06ff8934d4c95051afd3"
        },
        "date": 1797264972473,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1933.96,
            "unit": "ms",
            "extra": "min 1897.33ms, stddev 1650.18ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1216.04,
            "unit": "ms",
            "extra": "min 1208.85ms, stddev 440.76ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.62,
            "unit": "ms",
            "extra": "min 6.42ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.77,
            "unit": "ms",
            "extra": "min 41.55ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.6,
            "unit": "ms",
            "extra": "min 2.48ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 1.96ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 111,
            "unit": "ms",
            "extra": "min 107.63ms, stddev 5.07ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 71.89,
            "unit": "ms",
            "extra": "min 70.24ms, stddev 48.65ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1899.21,
            "unit": "ms",
            "extra": "min 1897.29ms, stddev 29.71ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1279.84,
            "unit": "ms",
            "extra": "min 1272.35ms, stddev 10.65ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1054.94,
            "unit": "ms",
            "extra": "min 1053.17ms, stddev 1.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1051.21,
            "unit": "ms",
            "extra": "min 1049.79ms, stddev 4.87ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1157.25,
            "unit": "ms",
            "extra": "min 1153.98ms, stddev 4.17ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1041.29,
            "unit": "ms",
            "extra": "min 1039.69ms, stddev 1.74ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.57,
            "unit": "ms",
            "extra": "min 41.08ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.68,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.18,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1592.1,
            "unit": "ms",
            "extra": "min 1588.89ms, stddev 2.24ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 752.06,
            "unit": "ms",
            "extra": "min 745.8ms, stddev 7.03ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
          "id": "00084cdc17fa77e06fb7932362a33cc4df1b52e0",
          "message": "Merge pull request #13890 from kelsos/fix/cached-net-worth-disabled-chains\n\nfix(frontend): show partially cached net worth",
          "timestamp": "2026-12-15T16:43:41Z",
          "url": "https://github.com/rotki/rotki/commit/00084cdc17fa77e06fb7932362a33cc4df1b52e0"
        },
        "date": 1797367868310,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2314.08,
            "unit": "ms",
            "extra": "min 2311.65ms, stddev 1943.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1402.52,
            "unit": "ms",
            "extra": "min 1380.31ms, stddev 502.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 9.02,
            "unit": "ms",
            "extra": "min 8.87ms, stddev 0.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 49.11,
            "unit": "ms",
            "extra": "min 46.6ms, stddev 1.49ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 3.05,
            "unit": "ms",
            "extra": "min 2.74ms, stddev 0.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.42,
            "unit": "ms",
            "extra": "min 2.32ms, stddev 0.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 138.45,
            "unit": "ms",
            "extra": "min 135.6ms, stddev 2.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 90.3,
            "unit": "ms",
            "extra": "min 87.51ms, stddev 3.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2104.22,
            "unit": "ms",
            "extra": "min 2102.41ms, stddev 104.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1412.21,
            "unit": "ms",
            "extra": "min 1374.85ms, stddev 39.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1042.7,
            "unit": "ms",
            "extra": "min 1026.24ms, stddev 14.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1042.73,
            "unit": "ms",
            "extra": "min 1029.42ms, stddev 13.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1149.86,
            "unit": "ms",
            "extra": "min 1129.87ms, stddev 17.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1027.82,
            "unit": "ms",
            "extra": "min 1017.63ms, stddev 16.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 41.63,
            "unit": "ms",
            "extra": "min 40.19ms, stddev 2.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.47ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.2,
            "unit": "ms",
            "extra": "min 2.07ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1620.66,
            "unit": "ms",
            "extra": "min 1597.12ms, stddev 28.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 791.29,
            "unit": "ms",
            "extra": "min 774.39ms, stddev 20.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "1f61ec4f7825696b779d14dc961cb0d11ffe0a11",
          "message": "Merge pull request #13895 from yabirgb/fix/compound-v3-liquidation-debt-settlement\n\nFix Compound v3 liquidation debt settlement",
          "timestamp": "2026-12-16T12:49:13Z",
          "url": "https://github.com/rotki/rotki/commit/1f61ec4f7825696b779d14dc961cb0d11ffe0a11"
        },
        "date": 1797425435354,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1896.6,
            "unit": "ms",
            "extra": "min 1803.59ms, stddev 1506.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1169.21,
            "unit": "ms",
            "extra": "min 1073.82ms, stddev 426.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.86,
            "unit": "ms",
            "extra": "min 6.32ms, stddev 0.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 38.8,
            "unit": "ms",
            "extra": "min 38.01ms, stddev 2.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.49,
            "unit": "ms",
            "extra": "min 2.1ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.92,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 99.72,
            "unit": "ms",
            "extra": "min 92.1ms, stddev 5.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 66.07,
            "unit": "ms",
            "extra": "min 61.69ms, stddev 107.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1881.13,
            "unit": "ms",
            "extra": "min 1741.81ms, stddev 89.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1157.96,
            "unit": "ms",
            "extra": "min 1101.61ms, stddev 51.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 916.97,
            "unit": "ms",
            "extra": "min 911.13ms, stddev 4.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 911.52,
            "unit": "ms",
            "extra": "min 909.2ms, stddev 9.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 997.32,
            "unit": "ms",
            "extra": "min 996.72ms, stddev 17.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 901.84,
            "unit": "ms",
            "extra": "min 899.35ms, stddev 4.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.15,
            "unit": "ms",
            "extra": "min 39.67ms, stddev 0.73ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.1ms, stddev 0.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.95,
            "unit": "ms",
            "extra": "min 1.75ms, stddev 0.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1384.89,
            "unit": "ms",
            "extra": "min 1367.37ms, stddev 12.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 703.49,
            "unit": "ms",
            "extra": "min 680.4ms, stddev 15.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "dfd2fe9ee6be5c7b4de3c539e5ecafb73950d260",
          "message": "fix(frontend): name the issue of a highlight\n\nOpening the event of a data issue always said it was highlighted because\nthe balance went negative, also for a missing price, a missing cost\nbasis or an incomplete swap. The link now carries the kind of issue and\nthe chip names it. Negative balances keep their link and their text.\n\nLLM-Model: anthropic/claude-opus-5-5\nHarness: Claude Code 2.1.347",
          "timestamp": "2026-12-16T16:45:38Z",
          "url": "https://github.com/rotki/rotki/commit/dfd2fe9ee6be5c7b4de3c539e5ecafb73950d260"
        },
        "date": 1797493394760,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1635.05,
            "unit": "ms",
            "extra": "min 1613.09ms, stddev 1397.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1010.64,
            "unit": "ms",
            "extra": "min 1002.43ms, stddev 361.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.74,
            "unit": "ms",
            "extra": "min 4.6ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.79,
            "unit": "ms",
            "extra": "min 32.62ms, stddev 0.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.91,
            "unit": "ms",
            "extra": "min 1.8ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.52ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 87.23,
            "unit": "ms",
            "extra": "min 86.64ms, stddev 3.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 59.09,
            "unit": "ms",
            "extra": "min 58.48ms, stddev 18.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1634.36,
            "unit": "ms",
            "extra": "min 1631.04ms, stddev 1.68ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1066.42,
            "unit": "ms",
            "extra": "min 1062.49ms, stddev 3.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 885.05,
            "unit": "ms",
            "extra": "min 883.6ms, stddev 1.6ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 885.87,
            "unit": "ms",
            "extra": "min 883.48ms, stddev 2.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 968.96,
            "unit": "ms",
            "extra": "min 966.06ms, stddev 1.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 873.86,
            "unit": "ms",
            "extra": "min 871.94ms, stddev 1.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.49,
            "unit": "ms",
            "extra": "min 32.34ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.76ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.55,
            "unit": "ms",
            "extra": "min 1.52ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1331.77,
            "unit": "ms",
            "extra": "min 1327.44ms, stddev 3.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 638.39,
            "unit": "ms",
            "extra": "min 636.47ms, stddev 1.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "d83f83348708a1ee2919e7659d6624599d5285f5",
          "message": "Merge pull request #13884 from yabirgb/perf-surgical-hot-path-fixes\n\nEliminate hot-path backend waste in decoding, pricing, and API serialization",
          "timestamp": "2026-12-17T17:43:01Z",
          "url": "https://github.com/rotki/rotki/commit/d83f83348708a1ee2919e7659d6624599d5285f5"
        },
        "date": 1797577483574,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2100.52,
            "unit": "ms",
            "extra": "min 2048.43ms, stddev 1735.85ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1313.72,
            "unit": "ms",
            "extra": "min 1302.63ms, stddev 432.55ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.2,
            "unit": "ms",
            "extra": "min 6.01ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 40.4,
            "unit": "ms",
            "extra": "min 39.89ms, stddev 0.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.57,
            "unit": "ms",
            "extra": "min 2.45ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.24,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 123.87,
            "unit": "ms",
            "extra": "min 122.33ms, stddev 1.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 80.47,
            "unit": "ms",
            "extra": "min 79.83ms, stddev 0.67ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2046.04,
            "unit": "ms",
            "extra": "min 2044.36ms, stddev 1.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1392.21,
            "unit": "ms",
            "extra": "min 1375.77ms, stddev 21.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1043.4,
            "unit": "ms",
            "extra": "min 1034.12ms, stddev 4.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1041.08,
            "unit": "ms",
            "extra": "min 1032.49ms, stddev 3.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1147.95,
            "unit": "ms",
            "extra": "min 1142.39ms, stddev 3.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1026.07,
            "unit": "ms",
            "extra": "min 1024.77ms, stddev 1.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.1,
            "unit": "ms",
            "extra": "min 39.92ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.45,
            "unit": "ms",
            "extra": "min 2.42ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.14,
            "unit": "ms",
            "extra": "min 2.11ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1618.7,
            "unit": "ms",
            "extra": "min 1614.46ms, stddev 10.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 786.71,
            "unit": "ms",
            "extra": "min 782.74ms, stddev 2.76ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "f7ea0be360a3872dd35c0f60ca20c68c5ffd9168",
          "message": "fix: reuse duplicate Google Calendar matches\n\nWhen several legacy Google events exactly matched one local entry,\nsync treated them as ambiguous and created another copy. Link the\nlowest Google event ID regardless of listing order, using its ETag\nto patch only the private sync ID.\n\nExclude the remaining copies from one-to-one matching so another\nwallet cannot overwrite them. Cover both listing orders and groups\nwith a second local entry. The schema and sync API stay unchanged.\n\nLLM-Model: openai/gpt-6.3-astra\nHarness: codex-cli 0.178.0",
          "timestamp": "2026-12-18T21:58:35Z",
          "url": "https://github.com/rotki/rotki/commit/f7ea0be360a3872dd35c0f60ca20c68c5ffd9168"
        },
        "date": 1797663095047,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1492.35,
            "unit": "ms",
            "extra": "min 1433.87ms, stddev 1346.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 902.02,
            "unit": "ms",
            "extra": "min 853.2ms, stddev 322.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.5,
            "unit": "ms",
            "extra": "min 4.43ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 31.72,
            "unit": "ms",
            "extra": "min 29.46ms, stddev 1.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.65ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.35,
            "unit": "ms",
            "extra": "min 1.32ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 77.16,
            "unit": "ms",
            "extra": "min 73.29ms, stddev 2.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 49.09,
            "unit": "ms",
            "extra": "min 48.9ms, stddev 1.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1538.11,
            "unit": "ms",
            "extra": "min 1535.93ms, stddev 109.65ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 900.97,
            "unit": "ms",
            "extra": "min 890.01ms, stddev 57.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 649.65,
            "unit": "ms",
            "extra": "min 644.23ms, stddev 6.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 647.2,
            "unit": "ms",
            "extra": "min 637.8ms, stddev 7.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 711.87,
            "unit": "ms",
            "extra": "min 706.54ms, stddev 7.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 635.99,
            "unit": "ms",
            "extra": "min 633.29ms, stddev 7.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.65,
            "unit": "ms",
            "extra": "min 31.7ms, stddev 1.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.07,
            "unit": "ms",
            "extra": "min 1.69ms, stddev 0.24ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.51,
            "unit": "ms",
            "extra": "min 1.33ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 973.13,
            "unit": "ms",
            "extra": "min 967.51ms, stddev 4.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 496.45,
            "unit": "ms",
            "extra": "min 488.41ms, stddev 10.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "3fb09b99aa994ad329ec9a34a60de5239ee4be33",
          "message": "fix: repair snapshot totals missing NFT values\n\nThe old snapshot checkbox could save a total without the NFTs that\nthe global setting later subtracted again. Restore the full net\nbalance during the v53 to v54 upgrade when the stored value matches\nthe balance without legacy NFTs and the locations confirm the full\namount. Match the editor's tolerance and keep decimal precision.\n\nLeave ambiguous snapshots for manual reconciliation. This data-only\nstep runs before the location conversion and needs no schema change.\nDatabases already on v54 do not rerun the upgrade.\n\nLLM-Model: openai/gpt-6\nHarness: codex-tui 0.178.0",
          "timestamp": "2026-12-19T15:34:46Z",
          "url": "https://github.com/rotki/rotki/commit/3fb09b99aa994ad329ec9a34a60de5239ee4be33"
        },
        "date": 1797750014487,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1789.9,
            "unit": "ms",
            "extra": "min 1737.27ms, stddev 1507.63ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1236.79,
            "unit": "ms",
            "extra": "min 1165.7ms, stddev 394.76ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.75,
            "unit": "ms",
            "extra": "min 5.51ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 38.05,
            "unit": "ms",
            "extra": "min 37.68ms, stddev 0.37ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.38,
            "unit": "ms",
            "extra": "min 2.32ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.02,
            "unit": "ms",
            "extra": "min 1.91ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 99.66,
            "unit": "ms",
            "extra": "min 99.01ms, stddev 8.8ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 67.64,
            "unit": "ms",
            "extra": "min 65.19ms, stddev 46.27ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1737.12,
            "unit": "ms",
            "extra": "min 1733.97ms, stddev 26.05ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1237.36,
            "unit": "ms",
            "extra": "min 1227.1ms, stddev 5.88ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1017.37,
            "unit": "ms",
            "extra": "min 1007.96ms, stddev 4.98ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1016.52,
            "unit": "ms",
            "extra": "min 1006.87ms, stddev 5.43ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1118.01,
            "unit": "ms",
            "extra": "min 1110.82ms, stddev 4.02ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1002.61,
            "unit": "ms",
            "extra": "min 1000.65ms, stddev 5.19ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 37.99,
            "unit": "ms",
            "extra": "min 37.56ms, stddev 0.32ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.46,
            "unit": "ms",
            "extra": "min 2.29ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.03,
            "unit": "ms",
            "extra": "min 1.87ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1537.56,
            "unit": "ms",
            "extra": "min 1525.92ms, stddev 5.68ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 740.12,
            "unit": "ms",
            "extra": "min 731.65ms, stddev 5.57ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
          "id": "9ff15607e3ebce27c4798f5b776f34d50c759259",
          "message": "test: use beaconcha.in v2 in validator error mock\n\nMatch the missing API key message returned by the v2 validators\nendpoint. Keep coverage of the friendly error shown when adding a\nvalidator without credentials. Runtime behavior is unchanged.\n\nLLM-Model: openai/gpt-6.3-astra\nHarness: codex-tui 0.178.0",
          "timestamp": "2026-12-20T19:52:43Z",
          "url": "https://github.com/rotki/rotki/commit/9ff15607e3ebce27c4798f5b776f34d50c759259"
        },
        "date": 1797839261179,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1874.72,
            "unit": "ms",
            "extra": "min 1841.34ms, stddev 1613.33ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1267.37,
            "unit": "ms",
            "extra": "min 1213.35ms, stddev 391.2ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6,
            "unit": "ms",
            "extra": "min 5.77ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 39.57,
            "unit": "ms",
            "extra": "min 39.07ms, stddev 0.6ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.59,
            "unit": "ms",
            "extra": "min 2.36ms, stddev 0.17ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.15,
            "unit": "ms",
            "extra": "min 1.94ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 104.56,
            "unit": "ms",
            "extra": "min 104.39ms, stddev 1.9ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 69.51,
            "unit": "ms",
            "extra": "min 68.24ms, stddev 9.39ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1843.56,
            "unit": "ms",
            "extra": "min 1842.18ms, stddev 6.24ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1276.63,
            "unit": "ms",
            "extra": "min 1272.89ms, stddev 27.53ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1055.71,
            "unit": "ms",
            "extra": "min 1053.25ms, stddev 2.76ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1058.65,
            "unit": "ms",
            "extra": "min 1053.42ms, stddev 3.78ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1161.83,
            "unit": "ms",
            "extra": "min 1159.33ms, stddev 3.36ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1045.78,
            "unit": "ms",
            "extra": "min 1041.77ms, stddev 4.15ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 40.3,
            "unit": "ms",
            "extra": "min 39.93ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.5,
            "unit": "ms",
            "extra": "min 2.35ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.08,
            "unit": "ms",
            "extra": "min 2.0ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1596.78,
            "unit": "ms",
            "extra": "min 1593.68ms, stddev 2.0ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 768.97,
            "unit": "ms",
            "extra": "min 756.21ms, stddev 6.2ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
          "id": "09f124d037236f0604665ca8902b188806288988",
          "message": "Merge pull request #13954 from yabirgb/fix/historical-processing-followup\n\nRetry historical balance processing after an early completion",
          "timestamp": "2026-12-21T16:29:13Z",
          "url": "https://github.com/rotki/rotki/commit/09f124d037236f0604665ca8902b188806288988"
        },
        "date": 1797926092893,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1740.75,
            "unit": "ms",
            "extra": "min 1690.9ms, stddev 1411.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1305.17,
            "unit": "ms",
            "extra": "min 1012.28ms, stddev 361.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.72,
            "unit": "ms",
            "extra": "min 4.66ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 33.89,
            "unit": "ms",
            "extra": "min 33.63ms, stddev 0.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.89,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.57,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 89.95,
            "unit": "ms",
            "extra": "min 88.21ms, stddev 5.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 60.63,
            "unit": "ms",
            "extra": "min 59.64ms, stddev 29.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1689.12,
            "unit": "ms",
            "extra": "min 1687.74ms, stddev 45.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1086.25,
            "unit": "ms",
            "extra": "min 1077.61ms, stddev 14.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 891.46,
            "unit": "ms",
            "extra": "min 887.74ms, stddev 3.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 891.83,
            "unit": "ms",
            "extra": "min 891.1ms, stddev 5.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 976.45,
            "unit": "ms",
            "extra": "min 972.85ms, stddev 2.58ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 879.85,
            "unit": "ms",
            "extra": "min 877.65ms, stddev 3.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 34.81,
            "unit": "ms",
            "extra": "min 32.98ms, stddev 1.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.9,
            "unit": "ms",
            "extra": "min 1.84ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.67,
            "unit": "ms",
            "extra": "min 1.57ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1343.5,
            "unit": "ms",
            "extra": "min 1339.66ms, stddev 27.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 703.11,
            "unit": "ms",
            "extra": "min 655.21ms, stddev 94.18ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "9e410ea226527125842bc53479ac41458de3f306",
          "message": "Merge pull request #13968 from yabirgb/t3/oracle-rate-limit-recovery",
          "timestamp": "2026-12-22T17:27:45Z",
          "url": "https://github.com/rotki/rotki/commit/9e410ea226527125842bc53479ac41458de3f306"
        },
        "date": 1798011914100,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1383.12,
            "unit": "ms",
            "extra": "min 1330.51ms, stddev 1413.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 887.39,
            "unit": "ms",
            "extra": "min 789.34ms, stddev 314.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.8,
            "unit": "ms",
            "extra": "min 3.53ms, stddev 0.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 27.96,
            "unit": "ms",
            "extra": "min 26.7ms, stddev 1.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.51ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.18,
            "unit": "ms",
            "extra": "min 1.16ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 66.9,
            "unit": "ms",
            "extra": "min 65.74ms, stddev 5.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 45.12,
            "unit": "ms",
            "extra": "min 42.78ms, stddev 2.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1279.32,
            "unit": "ms",
            "extra": "min 1172.81ms, stddev 78.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 824.47,
            "unit": "ms",
            "extra": "min 782.48ms, stddev 33.54ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 617.05,
            "unit": "ms",
            "extra": "min 584.3ms, stddev 15.75ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 601.63,
            "unit": "ms",
            "extra": "min 582.6ms, stddev 12.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 656.76,
            "unit": "ms",
            "extra": "min 644.99ms, stddev 13.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 596.24,
            "unit": "ms",
            "extra": "min 576.34ms, stddev 11.89ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 24.89,
            "unit": "ms",
            "extra": "min 24.19ms, stddev 2.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.4,
            "unit": "ms",
            "extra": "min 1.3ms, stddev 0.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.14,
            "unit": "ms",
            "extra": "min 1.07ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 901.43,
            "unit": "ms",
            "extra": "min 878.75ms, stddev 12.44ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 440.15,
            "unit": "ms",
            "extra": "min 421.25ms, stddev 11.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "0a6e13a60f4d0fa54c981f83d5f7c2135d41fff0",
          "message": "fix: discover Lido withdrawals from receipts\n\nThe old balance query looked for a previous redemption, so first\nrequests and transferred receipts could leave ETH out of balances.\nFind tracked accounts with withdrawal queue NFT activity, including\nthe recipient of a transfer between tracked accounts. Keep the queue\nas the source of current ownership and payouts.\n\nExisting decoded events are sufficient. No database migration or\nmarketplace access is required.\n\nFix #13992\n\nLLM-Model: openai/gpt-6.3-astra\nHarness: codex-tui 0.178.0",
          "timestamp": "2026-12-23T21:43:33Z",
          "url": "https://github.com/rotki/rotki/commit/0a6e13a60f4d0fa54c981f83d5f7c2135d41fff0"
        },
        "date": 1798098611127,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2101.33,
            "unit": "ms",
            "extra": "min 2049.71ms, stddev 1797.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1316.15,
            "unit": "ms",
            "extra": "min 1308.76ms, stddev 447.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.28,
            "unit": "ms",
            "extra": "min 6.14ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.25,
            "unit": "ms",
            "extra": "min 40.99ms, stddev 0.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.59,
            "unit": "ms",
            "extra": "min 2.41ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 2.09ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 124.94,
            "unit": "ms",
            "extra": "min 124.34ms, stddev 0.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.73,
            "unit": "ms",
            "extra": "min 80.72ms, stddev 0.94ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2104.66,
            "unit": "ms",
            "extra": "min 2050.51ms, stddev 44.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1418.48,
            "unit": "ms",
            "extra": "min 1385.81ms, stddev 17.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1051.41,
            "unit": "ms",
            "extra": "min 1045.25ms, stddev 4.95ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1048.6,
            "unit": "ms",
            "extra": "min 1044.04ms, stddev 3.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1156.63,
            "unit": "ms",
            "extra": "min 1148.97ms, stddev 3.82ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1035.76,
            "unit": "ms",
            "extra": "min 1029.84ms, stddev 4.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 44,
            "unit": "ms",
            "extra": "min 40.9ms, stddev 2.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.56,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.22,
            "unit": "ms",
            "extra": "min 2.06ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1636.77,
            "unit": "ms",
            "extra": "min 1628.8ms, stddev 11.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 796.36,
            "unit": "ms",
            "extra": "min 793.08ms, stddev 7.99ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "2041399f631bfe058f1c2528758a1106fc66c4ed",
          "message": "Merge pull request #14001 from yabirgb/t3/issue-13997-regression-fixes\n\nPreserve ACB remainders and cover realized PnL regressions",
          "timestamp": "2026-12-24T13:54:07Z",
          "url": "https://github.com/rotki/rotki/commit/2041399f631bfe058f1c2528758a1106fc66c4ed"
        },
        "date": 1798185698037,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1840.03,
            "unit": "ms",
            "extra": "min 1792.84ms, stddev 1371.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1013.18,
            "unit": "ms",
            "extra": "min 1005.44ms, stddev 364.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.7,
            "unit": "ms",
            "extra": "min 4.64ms, stddev 0.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.93,
            "unit": "ms",
            "extra": "min 32.86ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.93,
            "unit": "ms",
            "extra": "min 1.89ms, stddev 0.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.67,
            "unit": "ms",
            "extra": "min 1.63ms, stddev 0.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 85.73,
            "unit": "ms",
            "extra": "min 85.31ms, stddev 8.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.73,
            "unit": "ms",
            "extra": "min 57.7ms, stddev 29.35ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1635.47,
            "unit": "ms",
            "extra": "min 1634.91ms, stddev 0.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1083.11,
            "unit": "ms",
            "extra": "min 1066.31ms, stddev 61.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 882.63,
            "unit": "ms",
            "extra": "min 879.98ms, stddev 2.01ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 883.37,
            "unit": "ms",
            "extra": "min 882.61ms, stddev 1.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 967.97,
            "unit": "ms",
            "extra": "min 965.72ms, stddev 1.69ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 870.93,
            "unit": "ms",
            "extra": "min 869.53ms, stddev 1.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.51,
            "unit": "ms",
            "extra": "min 32.15ms, stddev 0.32ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.9,
            "unit": "ms",
            "extra": "min 1.83ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.61,
            "unit": "ms",
            "extra": "min 1.53ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1331.06,
            "unit": "ms",
            "extra": "min 1326.38ms, stddev 2.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 658.12,
            "unit": "ms",
            "extra": "min 653.61ms, stddev 46.4ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "c0c27c62a02d678dbe571fa5f350a461ff1f6d8f",
          "message": "Merge pull request #14020 from LefterisJP/test/pnl-approval-lots\n\nTest approval handling through a split bridge",
          "timestamp": "2026-12-25T14:59:29Z",
          "url": "https://github.com/rotki/rotki/commit/c0c27c62a02d678dbe571fa5f350a461ff1f6d8f"
        },
        "date": 1798271173683,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1122.25,
            "unit": "ms",
            "extra": "min 1121.29ms, stddev 1012.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 724.24,
            "unit": "ms",
            "extra": "min 715.18ms, stddev 268.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.24,
            "unit": "ms",
            "extra": "min 3.21ms, stddev 0.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 22.73,
            "unit": "ms",
            "extra": "min 22.6ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.33,
            "unit": "ms",
            "extra": "min 1.29ms, stddev 0.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.09,
            "unit": "ms",
            "extra": "min 1.08ms, stddev 0.02ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 57.73,
            "unit": "ms",
            "extra": "min 57.45ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 37.3,
            "unit": "ms",
            "extra": "min 36.95ms, stddev 0.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1121.46,
            "unit": "ms",
            "extra": "min 1120.77ms, stddev 0.57ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 752.65,
            "unit": "ms",
            "extra": "min 740.98ms, stddev 18.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 570.66,
            "unit": "ms",
            "extra": "min 569.19ms, stddev 1.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 569.64,
            "unit": "ms",
            "extra": "min 567.76ms, stddev 2.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 627.91,
            "unit": "ms",
            "extra": "min 627.41ms, stddev 0.91ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 564.12,
            "unit": "ms",
            "extra": "min 562.05ms, stddev 2.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 22.92,
            "unit": "ms",
            "extra": "min 22.88ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.34,
            "unit": "ms",
            "extra": "min 1.23ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.11,
            "unit": "ms",
            "extra": "min 1.0ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 856.31,
            "unit": "ms",
            "extra": "min 852.14ms, stddev 1.96ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 418.03,
            "unit": "ms",
            "extra": "min 407.63ms, stddev 6.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "56ceb92522f0c4cd3edfa148484ddf02790fc118",
          "message": "fix: explain rebases on cost basis shortfalls\n\nA verified token balance could hide the reason for a missing purchase\nin the PnL details. Compare the signed adjustment once with all open\nshortfalls for that wallet, asset and time, including those off page.\n\nExpose a comparison only for a complete and current measurement. Keep\nthe valuation provisional because the closing balance cannot establish\nthe acquisition time or cost. No income, lots or report totals change.\n\nFix #14042\n\nLLM-Model: openai/gpt-6.3-astra\nHarness: Codex 0.178.0",
          "timestamp": "2026-12-26T22:09:14Z",
          "url": "https://github.com/rotki/rotki/commit/56ceb92522f0c4cd3edfa148484ddf02790fc118"
        },
        "date": 1798357417128,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1987.26,
            "unit": "ms",
            "extra": "min 1947.62ms, stddev 1673.28ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1267.38,
            "unit": "ms",
            "extra": "min 1235.27ms, stddev 439.99ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.67,
            "unit": "ms",
            "extra": "min 6.63ms, stddev 0.16ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 42.22,
            "unit": "ms",
            "extra": "min 41.83ms, stddev 0.53ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.67,
            "unit": "ms",
            "extra": "min 2.46ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.32,
            "unit": "ms",
            "extra": "min 1.99ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 114.33,
            "unit": "ms",
            "extra": "min 112.5ms, stddev 2.77ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 73.86,
            "unit": "ms",
            "extra": "min 72.18ms, stddev 31.11ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1963.35,
            "unit": "ms",
            "extra": "min 1950.81ms, stddev 26.08ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1316.85,
            "unit": "ms",
            "extra": "min 1297.57ms, stddev 16.94ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1070.83,
            "unit": "ms",
            "extra": "min 1066.63ms, stddev 4.77ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1077,
            "unit": "ms",
            "extra": "min 1071.64ms, stddev 3.27ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1180.44,
            "unit": "ms",
            "extra": "min 1178.14ms, stddev 3.22ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1062.75,
            "unit": "ms",
            "extra": "min 1058.18ms, stddev 3.17ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 42.35,
            "unit": "ms",
            "extra": "min 41.78ms, stddev 0.6ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.84,
            "unit": "ms",
            "extra": "min 2.55ms, stddev 0.18ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.25,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1626.76,
            "unit": "ms",
            "extra": "min 1622.62ms, stddev 5.76ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 793.16,
            "unit": "ms",
            "extra": "min 781.86ms, stddev 7.76ms\nmachine: {\"cpu_model\": \"INTEL(R) XEON(R) PLATINUM 8573C\", \"logical_cpus\": 4}"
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
          "id": "56ceb92522f0c4cd3edfa148484ddf02790fc118",
          "message": "fix: explain rebases on cost basis shortfalls\n\nA verified token balance could hide the reason for a missing purchase\nin the PnL details. Compare the signed adjustment once with all open\nshortfalls for that wallet, asset and time, including those off page.\n\nExpose a comparison only for a complete and current measurement. Keep\nthe valuation provisional because the closing balance cannot establish\nthe acquisition time or cost. No income, lots or report totals change.\n\nFix #14042\n\nLLM-Model: openai/gpt-6.3-astra\nHarness: Codex 0.178.0",
          "timestamp": "2026-12-26T22:09:14Z",
          "url": "https://github.com/rotki/rotki/commit/56ceb92522f0c4cd3edfa148484ddf02790fc118"
        },
        "date": 1798447537228,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1741.43,
            "unit": "ms",
            "extra": "min 1688.31ms, stddev 1412.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1191.72,
            "unit": "ms",
            "extra": "min 1025.37ms, stddev 382.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.03,
            "unit": "ms",
            "extra": "min 4.78ms, stddev 0.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 35.55,
            "unit": "ms",
            "extra": "min 34.73ms, stddev 5.21ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.92,
            "unit": "ms",
            "extra": "min 1.81ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.65,
            "unit": "ms",
            "extra": "min 1.58ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 93.82,
            "unit": "ms",
            "extra": "min 90.89ms, stddev 1.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 61.47,
            "unit": "ms",
            "extra": "min 59.03ms, stddev 14.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1739.06,
            "unit": "ms",
            "extra": "min 1637.83ms, stddev 46.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1106.41,
            "unit": "ms",
            "extra": "min 1081.17ms, stddev 50.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 893.41,
            "unit": "ms",
            "extra": "min 888.67ms, stddev 2.38ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 892.91,
            "unit": "ms",
            "extra": "min 892.06ms, stddev 2.41ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 977.09,
            "unit": "ms",
            "extra": "min 973.12ms, stddev 3.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 881.7,
            "unit": "ms",
            "extra": "min 881.22ms, stddev 1.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 33.88,
            "unit": "ms",
            "extra": "min 32.98ms, stddev 1.33ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.94,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.67,
            "unit": "ms",
            "extra": "min 1.62ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1350.39,
            "unit": "ms",
            "extra": "min 1338.66ms, stddev 6.77ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 661.53,
            "unit": "ms",
            "extra": "min 654.0ms, stddev 5.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "434871cdf4bad9ce6be2c45840aa006575c13818",
          "message": "Merge pull request #14176 from yabirgb/t3/simplify-filtering-system\n\nSimplify history event filters and fix two query errors",
          "timestamp": "2026-12-29T08:42:33Z",
          "url": "https://github.com/rotki/rotki/commit/434871cdf4bad9ce6be2c45840aa006575c13818"
        },
        "date": 1798534103942,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 2105.52,
            "unit": "ms",
            "extra": "min 2101.29ms, stddev 1857.63ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1323.95,
            "unit": "ms",
            "extra": "min 1321.36ms, stddev 462.47ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 6.2,
            "unit": "ms",
            "extra": "min 6.17ms, stddev 0.28ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 41.58,
            "unit": "ms",
            "extra": "min 40.82ms, stddev 1.16ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 2.54,
            "unit": "ms",
            "extra": "min 2.36ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 2.03ms, stddev 0.14ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 127.96,
            "unit": "ms",
            "extra": "min 123.94ms, stddev 2.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 81.59,
            "unit": "ms",
            "extra": "min 81.1ms, stddev 1.9ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 2104.02,
            "unit": "ms",
            "extra": "min 2050.26ms, stddev 25.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1405.8,
            "unit": "ms",
            "extra": "min 1384.46ms, stddev 10.61ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 1045.5,
            "unit": "ms",
            "extra": "min 1039.58ms, stddev 3.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 1048.12,
            "unit": "ms",
            "extra": "min 1042.95ms, stddev 2.83ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 1151.57,
            "unit": "ms",
            "extra": "min 1149.5ms, stddev 2.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 1030.41,
            "unit": "ms",
            "extra": "min 1029.12ms, stddev 2.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 42.02,
            "unit": "ms",
            "extra": "min 40.57ms, stddev 1.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.56,
            "unit": "ms",
            "extra": "min 2.39ms, stddev 0.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 2.23,
            "unit": "ms",
            "extra": "min 2.05ms, stddev 0.12ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1637.46,
            "unit": "ms",
            "extra": "min 1629.65ms, stddev 3.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 788.1,
            "unit": "ms",
            "extra": "min 785.52ms, stddev 5.23ms\nmachine: {\"cpu_model\": \"AMD EPYC 7763 64-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "0f49e0e3d22014d633674b7b2253a10b21464549",
          "message": "fix: close the session after a failed resume\n\nA settings failure can end the local unlock before idle logout\nstarts, leaving Core logged in behind the login form. A retry then\ninherits the previous deadline and can get stuck in the ready phase.\n\nReconcile the previous profile on recovery errors even if its idle\ndeadline is still ahead. Reset an expired unlock before returning to\nlogin and keep the native fallback available if cleanup fails.\nNormal startup and successful recovery keep their existing behavior.\n\nLLM-Model: openai/gpt-6.3-astra\nHarness: Codex 0.178.0",
          "timestamp": "2026-12-29T21:30:02Z",
          "url": "https://github.com/rotki/rotki/commit/0f49e0e3d22014d633674b7b2253a10b21464549"
        },
        "date": 1798619372087,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1280.2,
            "unit": "ms",
            "extra": "min 1223.49ms, stddev 1068.7ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 799.77,
            "unit": "ms",
            "extra": "min 774.43ms, stddev 280.09ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.56,
            "unit": "ms",
            "extra": "min 3.43ms, stddev 0.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 24.53,
            "unit": "ms",
            "extra": "min 24.16ms, stddev 0.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.37,
            "unit": "ms",
            "extra": "min 1.32ms, stddev 0.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.1,
            "unit": "ms",
            "extra": "min 1.06ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 62.96,
            "unit": "ms",
            "extra": "min 61.17ms, stddev 0.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 39.78,
            "unit": "ms",
            "extra": "min 39.66ms, stddev 0.3ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1225.03,
            "unit": "ms",
            "extra": "min 1170.15ms, stddev 37.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 822.08,
            "unit": "ms",
            "extra": "min 807.0ms, stddev 30.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 619.19,
            "unit": "ms",
            "extra": "min 600.69ms, stddev 14.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 613.06,
            "unit": "ms",
            "extra": "min 598.84ms, stddev 10.42ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 677.97,
            "unit": "ms",
            "extra": "min 657.0ms, stddev 13.13ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 597.47,
            "unit": "ms",
            "extra": "min 585.22ms, stddev 12.72ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 25.02,
            "unit": "ms",
            "extra": "min 23.58ms, stddev 1.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.45,
            "unit": "ms",
            "extra": "min 1.37ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.16,
            "unit": "ms",
            "extra": "min 1.13ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 899.03,
            "unit": "ms",
            "extra": "min 890.3ms, stddev 24.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 436.68,
            "unit": "ms",
            "extra": "min 431.46ms, stddev 9.43ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "701b98769bbda78256bfe7fe7446a19bcd078dc4",
          "message": "Isolate Bitcoin balance tests and verify fallback\n\nInitialize the price fixture in both tests so holding price lookups\nwork even when no earlier test has initialized the Inquirer cache.\n\nPatch the request helper used by the explorer callbacks and verify\nthe fallback order and the error when all three providers fail.\n\nLLM-Model: openai/gpt-6.3-astra\nHarness: Codex 0.180.0",
          "timestamp": "2026-12-30T17:26:49Z",
          "url": "https://github.com/rotki/rotki/commit/701b98769bbda78256bfe7fe7446a19bcd078dc4"
        },
        "date": 1798705767785,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1329.4,
            "unit": "ms",
            "extra": "min 1310.87ms, stddev 1160.03ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 801.14,
            "unit": "ms",
            "extra": "min 768.83ms, stddev 289.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 3.9,
            "unit": "ms",
            "extra": "min 3.56ms, stddev 0.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 27.3,
            "unit": "ms",
            "extra": "min 26.42ms, stddev 0.66ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.62,
            "unit": "ms",
            "extra": "min 1.47ms, stddev 0.15ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.21,
            "unit": "ms",
            "extra": "min 1.09ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 65.73,
            "unit": "ms",
            "extra": "min 64.57ms, stddev 1.0ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 43.54,
            "unit": "ms",
            "extra": "min 41.99ms, stddev 0.86ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1279.05,
            "unit": "ms",
            "extra": "min 1277.25ms, stddev 1.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 804.05,
            "unit": "ms",
            "extra": "min 800.22ms, stddev 23.56ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 595.62,
            "unit": "ms",
            "extra": "min 591.07ms, stddev 3.48ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 592.67,
            "unit": "ms",
            "extra": "min 590.49ms, stddev 2.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 652,
            "unit": "ms",
            "extra": "min 651.35ms, stddev 5.25ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 588.94,
            "unit": "ms",
            "extra": "min 583.83ms, stddev 3.59ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 27.69,
            "unit": "ms",
            "extra": "min 26.49ms, stddev 0.98ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.64,
            "unit": "ms",
            "extra": "min 1.56ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.22,
            "unit": "ms",
            "extra": "min 1.19ms, stddev 0.05ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 894.61,
            "unit": "ms",
            "extra": "min 888.85ms, stddev 5.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 428.6,
            "unit": "ms",
            "extra": "min 426.65ms, stddev 3.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V45 96-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "701b98769bbda78256bfe7fe7446a19bcd078dc4",
          "message": "Isolate Bitcoin balance tests and verify fallback\n\nInitialize the price fixture in both tests so holding price lookups\nwork even when no earlier test has initialized the Inquirer cache.\n\nPatch the request helper used by the explorer callbacks and verify\nthe fallback order and the error when all three providers fail.\n\nLLM-Model: openai/gpt-6.3-astra\nHarness: Codex 0.180.0",
          "timestamp": "2026-12-30T17:26:49Z",
          "url": "https://github.com/rotki/rotki/commit/701b98769bbda78256bfe7fe7446a19bcd078dc4"
        },
        "date": 1798793546553,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1684.54,
            "unit": "ms",
            "extra": "min 1635.22ms, stddev 1392.64ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1009.93,
            "unit": "ms",
            "extra": "min 1002.14ms, stddev 356.87ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 4.72,
            "unit": "ms",
            "extra": "min 4.65ms, stddev 0.17ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 32.92,
            "unit": "ms",
            "extra": "min 32.53ms, stddev 0.31ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.88,
            "unit": "ms",
            "extra": "min 1.86ms, stddev 0.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.64,
            "unit": "ms",
            "extra": "min 1.6ms, stddev 0.04ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 86.63,
            "unit": "ms",
            "extra": "min 85.81ms, stddev 9.29ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 58.89,
            "unit": "ms",
            "extra": "min 58.07ms, stddev 17.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1634.77,
            "unit": "ms",
            "extra": "min 1633.73ms, stddev 4.71ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1068.29,
            "unit": "ms",
            "extra": "min 1061.97ms, stddev 8.26ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 887.94,
            "unit": "ms",
            "extra": "min 883.2ms, stddev 2.45ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 886.79,
            "unit": "ms",
            "extra": "min 883.27ms, stddev 2.11ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 970.74,
            "unit": "ms",
            "extra": "min 968.64ms, stddev 2.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 873.18,
            "unit": "ms",
            "extra": "min 871.66ms, stddev 1.46ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 32.92,
            "unit": "ms",
            "extra": "min 32.54ms, stddev 0.2ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 1.84,
            "unit": "ms",
            "extra": "min 1.8ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.6,
            "unit": "ms",
            "extra": "min 1.55ms, stddev 0.06ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1335.07,
            "unit": "ms",
            "extra": "min 1334.42ms, stddev 1.93ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 636.88,
            "unit": "ms",
            "extra": "min 636.8ms, stddev 1.52ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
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
          "id": "d3aaf28eb08259f4cf7863ae30875d642773992f",
          "message": "fix: reject stale historical balance writes\n\nIgnoring a token during replay could leave a stale balance metric or\nrestore a processing stop after its issue was removed. Check the pass's\naccounting revision under the writer lock before flushing metrics,\nresolving issues and finalizing stops, including on an empty replay.\n\nExercise both commit boundaries and verify a fresh pass succeeds.\n\nLLM-Model: openai/gpt-6.3-astra\nHarness: Codex 0.180.0",
          "timestamp": "2027-01-01T22:44:01Z",
          "url": "https://github.com/rotki/rotki/commit/d3aaf28eb08259f4cf7863ae30875d642773992f"
        },
        "date": 1798877860409,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "small/boot_to_ping",
            "value": 1773.81,
            "unit": "ms",
            "extra": "min 1739.08ms, stddev 1385.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/user_unlock",
            "value": 1219.48,
            "unit": "ms",
            "extra": "min 1037.96ms, stddev 349.36ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/history_events_p1",
            "value": 5.01,
            "unit": "ms",
            "extra": "min 4.82ms, stddev 0.19ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/asset_search",
            "value": 35.45,
            "unit": "ms",
            "extra": "min 34.41ms, stddev 0.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/manual_balances",
            "value": 1.98,
            "unit": "ms",
            "extra": "min 1.85ms, stddev 0.08ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/netvalue_stats",
            "value": 1.7,
            "unit": "ms",
            "extra": "min 1.61ms, stddev 0.07ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/blockchain_balances_eth",
            "value": 90.41,
            "unit": "ms",
            "extra": "min 89.53ms, stddev 10.37ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "small/redecode_transactions",
            "value": 61.38,
            "unit": "ms",
            "extra": "min 59.26ms, stddev 73.78ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/boot_to_ping",
            "value": 1741.1,
            "unit": "ms",
            "extra": "min 1687.98ms, stddev 44.22ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/user_unlock",
            "value": 1097.99,
            "unit": "ms",
            "extra": "min 1085.43ms, stddev 7.53ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_p1",
            "value": 891.36,
            "unit": "ms",
            "extra": "min 888.94ms, stddev 1.5ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_deep",
            "value": 894.39,
            "unit": "ms",
            "extra": "min 889.97ms, stddev 2.74ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_filtered",
            "value": 977.82,
            "unit": "ms",
            "extra": "min 975.88ms, stddev 1.39ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/history_events_by_location",
            "value": 881.65,
            "unit": "ms",
            "extra": "min 879.55ms, stddev 1.8ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/asset_search",
            "value": 35.3,
            "unit": "ms",
            "extra": "min 32.99ms, stddev 1.81ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/manual_balances",
            "value": 2.19,
            "unit": "ms",
            "extra": "min 1.79ms, stddev 0.27ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/netvalue_stats",
            "value": 1.68,
            "unit": "ms",
            "extra": "min 1.54ms, stddev 0.1ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/blockchain_balances_eth",
            "value": 1348.79,
            "unit": "ms",
            "extra": "min 1345.89ms, stddev 2.97ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          },
          {
            "name": "whale/redecode_transactions",
            "value": 667.14,
            "unit": "ms",
            "extra": "min 657.5ms, stddev 6.92ms\nmachine: {\"cpu_model\": \"AMD EPYC 9V74 80-Core Processor\", \"logical_cpus\": 4}"
          }
        ]
      }
    ]
  }
}