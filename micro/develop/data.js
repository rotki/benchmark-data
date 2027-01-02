window.BENCHMARK_DATA = {
  "lastUpdate": 1798877863827,
  "repoUrl": "https://github.com/rotki/rotki",
  "entries": {
    "rotki backend micro benchmarks (develop)": [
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
        "date": 1781678911400,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 259.69942569240607,
            "unit": "iter/sec",
            "range": "stddev: 0.007635929902947351",
            "extra": "mean: 3.850605357843274 msec\nrounds: 204"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 186.64193766985315,
            "unit": "iter/sec",
            "range": "stddev: 0.000060572136980119436",
            "extra": "mean: 5.357852648148554 msec\nrounds: 162"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1368.9087357598203,
            "unit": "iter/sec",
            "range": "stddev: 0.000016309758624376774",
            "extra": "mean: 730.5088892174718 usec\nrounds: 1354"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 48670.40167781132,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024439218349607584",
            "extra": "mean: 20.546368337368722 usec\nrounds: 8199"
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
        "date": 1781764321474,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 257.5428259966744,
            "unit": "iter/sec",
            "range": "stddev: 0.007320313953069169",
            "extra": "mean: 3.88284937128442 msec\nrounds: 202"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 179.58107204064308,
            "unit": "iter/sec",
            "range": "stddev: 0.0009248688337081953",
            "extra": "mean: 5.568515593746308 msec\nrounds: 96"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1393.9508835372558,
            "unit": "iter/sec",
            "range": "stddev: 0.000012898422935544443",
            "extra": "mean: 717.3853912717674 usec\nrounds: 1329"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50599.87120216049,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025045132048661432",
            "extra": "mean: 19.762896154512394 usec\nrounds: 8426"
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
        "date": 1781851987911,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 294.06332940700753,
            "unit": "iter/sec",
            "range": "stddev: 0.0006104033214577717",
            "extra": "mean: 3.400628028039222 msec\nrounds: 214"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 168.87336271163542,
            "unit": "iter/sec",
            "range": "stddev: 0.00804831482597474",
            "extra": "mean: 5.921597011765431 msec\nrounds: 170"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1401.2993561760927,
            "unit": "iter/sec",
            "range": "stddev: 0.0000109155035469282",
            "extra": "mean: 713.6233921699854 usec\nrounds: 1354"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2414.620973121698,
            "unit": "iter/sec",
            "range": "stddev: 0.0002753132399975516",
            "extra": "mean: 414.143673533643 usec\nrounds: 971"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.717631000213773,
            "unit": "iter/sec",
            "range": "stddev: 0.002190416576549605",
            "extra": "mean: 114.71006285715443 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45293.19934559405,
            "unit": "iter/sec",
            "range": "stddev: 0.000002597404353921609",
            "extra": "mean: 22.078369698944137 usec\nrounds: 5564"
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
        "date": 1781935618007,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 335.4839619890008,
            "unit": "iter/sec",
            "range": "stddev: 0.0064585620090166105",
            "extra": "mean: 2.9807684220469115 msec\nrounds: 263"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 244.7094006493342,
            "unit": "iter/sec",
            "range": "stddev: 0.000034105346960786754",
            "extra": "mean: 4.0864797075490715 msec\nrounds: 212"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1894.9351753733672,
            "unit": "iter/sec",
            "range": "stddev: 0.000013719412604963646",
            "extra": "mean: 527.7225379506535 usec\nrounds: 1805"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1714.8702610911184,
            "unit": "iter/sec",
            "range": "stddev: 0.003244673180775144",
            "extra": "mean: 583.1344928471331 usec\nrounds: 1049"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.67287293071617,
            "unit": "iter/sec",
            "range": "stddev: 0.016809291722342946",
            "extra": "mean: 103.38190185715186 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 70510.76875862402,
            "unit": "iter/sec",
            "range": "stddev: 0.000001169661626695846",
            "extra": "mean: 14.182230850769049 usec\nrounds: 5614"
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
        "date": 1782023945327,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 261.08065428827246,
            "unit": "iter/sec",
            "range": "stddev: 0.007528843744452919",
            "extra": "mean: 3.8302340046070555 msec\nrounds: 217"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 185.96787007873894,
            "unit": "iter/sec",
            "range": "stddev: 0.00005779705867030652",
            "extra": "mean: 5.377272964284633 msec\nrounds: 168"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1381.196912598009,
            "unit": "iter/sec",
            "range": "stddev: 0.000014223076240616936",
            "extra": "mean: 724.0097272727147 usec\nrounds: 1320"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2437.246416674312,
            "unit": "iter/sec",
            "range": "stddev: 0.0003250586705840221",
            "extra": "mean: 410.29909538836324 usec\nrounds: 954"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.658869222162847,
            "unit": "iter/sec",
            "range": "stddev: 0.001750687492179865",
            "extra": "mean: 115.48852099999911 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46668.89088291606,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032481505011131217",
            "extra": "mean: 21.42755015345923 usec\nrounds: 5533"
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
        "date": 1782112267417,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 268.99854338196496,
            "unit": "iter/sec",
            "range": "stddev: 0.006291045100101999",
            "extra": "mean: 3.7174922489451854 msec\nrounds: 237"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 180.94462424016396,
            "unit": "iter/sec",
            "range": "stddev: 0.0004142349407740925",
            "extra": "mean: 5.526552690909022 msec\nrounds: 165"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1364.8135773817041,
            "unit": "iter/sec",
            "range": "stddev: 0.000013584243802513153",
            "extra": "mean: 732.7008000011456 usec\nrounds: 1350"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2583.6877778741596,
            "unit": "iter/sec",
            "range": "stddev: 0.00023033520465286927",
            "extra": "mean: 387.04367012286326 usec\nrounds: 1061"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.001595526055805,
            "unit": "iter/sec",
            "range": "stddev: 0.0019987293236337364",
            "extra": "mean: 111.0914167499999 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46085.6783609699,
            "unit": "iter/sec",
            "range": "stddev: 0.000002967886181545733",
            "extra": "mean: 21.69871499270157 usec\nrounds: 6063"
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
        "date": 1782194107837,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 263.8874553124027,
            "unit": "iter/sec",
            "range": "stddev: 0.007930669978815265",
            "extra": "mean: 3.789494270639548 msec\nrounds: 218"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 189.10015431617185,
            "unit": "iter/sec",
            "range": "stddev: 0.00007298496064280957",
            "extra": "mean: 5.288202982256794 msec\nrounds: 169"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1383.58724781799,
            "unit": "iter/sec",
            "range": "stddev: 0.00001218784041238145",
            "extra": "mean: 722.7589019608754 usec\nrounds: 1326"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2704.4185180430177,
            "unit": "iter/sec",
            "range": "stddev: 0.00024751309171881943",
            "extra": "mean: 369.7652539088603 usec\nrounds: 1024"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.955934737865416,
            "unit": "iter/sec",
            "range": "stddev: 0.005108984470282328",
            "extra": "mean: 111.65780337501019 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 47184.731118003125,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030816307241610586",
            "extra": "mean: 21.193296566618653 usec\nrounds: 5358"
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
        "date": 1782280292775,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 268.3209335594353,
            "unit": "iter/sec",
            "range": "stddev: 0.006849696820053263",
            "extra": "mean: 3.7268802949304436 msec\nrounds: 217"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 190.5288867995693,
            "unit": "iter/sec",
            "range": "stddev: 0.00004941505421961716",
            "extra": "mean: 5.248547959302204 msec\nrounds: 172"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1370.7987362831796,
            "unit": "iter/sec",
            "range": "stddev: 0.000017539214312479492",
            "extra": "mean: 729.5016938164291 usec\nrounds: 1326"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2604.7674566453734,
            "unit": "iter/sec",
            "range": "stddev: 0.00028034412190962635",
            "extra": "mean: 383.91143034621575 usec\nrounds: 1127"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.055270663472013,
            "unit": "iter/sec",
            "range": "stddev: 0.0025511422872800207",
            "extra": "mean: 110.43292212499978 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45741.478510031935,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024673750871214965",
            "extra": "mean: 21.86199555794162 usec\nrounds: 5403"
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
        "date": 1782288212048,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 278.73519411362025,
            "unit": "iter/sec",
            "range": "stddev: 0.006413577978689753",
            "extra": "mean: 3.5876345044263482 msec\nrounds: 226"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 192.47305266975889,
            "unit": "iter/sec",
            "range": "stddev: 0.000042188834462173185",
            "extra": "mean: 5.195532497298614 msec\nrounds: 185"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1445.0032503611817,
            "unit": "iter/sec",
            "range": "stddev: 0.000007748809729506337",
            "extra": "mean: 692.0399658270995 usec\nrounds: 1229"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3361.7997582208445,
            "unit": "iter/sec",
            "range": "stddev: 0.0001619803660186313",
            "extra": "mean: 297.4597156046043 usec\nrounds: 1083"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.006133199520574,
            "unit": "iter/sec",
            "range": "stddev: 0.000789277866479418",
            "extra": "mean: 90.85843155555848 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50866.6353660368,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016806605693859962",
            "extra": "mean: 19.659251939979722 usec\nrounds: 6315"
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
        "date": 1782366945001,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 257.4953644950514,
            "unit": "iter/sec",
            "range": "stddev: 0.007446627130191687",
            "extra": "mean: 3.883565057417639 msec\nrounds: 209"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 185.93460395204374,
            "unit": "iter/sec",
            "range": "stddev: 0.00005335873618059138",
            "extra": "mean: 5.378235028579833 msec\nrounds: 175"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1384.1385548829671,
            "unit": "iter/sec",
            "range": "stddev: 0.000013209615654785673",
            "extra": "mean: 722.4710246472058 usec\nrounds: 1339"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2264.3984389491425,
            "unit": "iter/sec",
            "range": "stddev: 0.00028376020417458277",
            "extra": "mean: 441.6183931234637 usec\nrounds: 931"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.315008144258098,
            "unit": "iter/sec",
            "range": "stddev: 0.0035670008848435754",
            "extra": "mean: 120.26446428564797 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46546.39728993532,
            "unit": "iter/sec",
            "range": "stddev: 0.000002721818807771015",
            "extra": "mean: 21.483939858353526 usec\nrounds: 7366"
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
        "date": 1782453631986,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 268.9850673772138,
            "unit": "iter/sec",
            "range": "stddev: 0.006658498176344026",
            "extra": "mean: 3.717678493273533 msec\nrounds: 223"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 189.35516818594914,
            "unit": "iter/sec",
            "range": "stddev: 0.0001825211322002391",
            "extra": "mean: 5.28108110055907 msec\nrounds: 179"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1445.502827946253,
            "unit": "iter/sec",
            "range": "stddev: 0.000017824567473556207",
            "extra": "mean: 691.8007911619127 usec\nrounds: 1403"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2533.588020543054,
            "unit": "iter/sec",
            "range": "stddev: 0.0002236291784159701",
            "extra": "mean: 394.6971614531309 usec\nrounds: 991"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.88244284524713,
            "unit": "iter/sec",
            "range": "stddev: 0.0013124479551637968",
            "extra": "mean: 101.1895556249982 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 49582.02726638623,
            "unit": "iter/sec",
            "range": "stddev: 0.00000170519285792219",
            "extra": "mean: 20.16859848483732 usec\nrounds: 8316"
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
        "date": 1782538817212,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 264.97249232650887,
            "unit": "iter/sec",
            "range": "stddev: 0.007602665600156597",
            "extra": "mean: 3.7739766540285364 msec\nrounds: 211"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 187.51688863262865,
            "unit": "iter/sec",
            "range": "stddev: 0.000057561231972576164",
            "extra": "mean: 5.3328529888267155 msec\nrounds: 179"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1388.15158302883,
            "unit": "iter/sec",
            "range": "stddev: 0.00003467096404912241",
            "extra": "mean: 720.3824223706781 usec\nrounds: 1198"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2523.0582057962943,
            "unit": "iter/sec",
            "range": "stddev: 0.0002632350480283586",
            "extra": "mean: 396.34440366959086 usec\nrounds: 1199"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.080786006093746,
            "unit": "iter/sec",
            "range": "stddev: 0.002170383570196092",
            "extra": "mean: 110.12262587500032 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46919.46669483488,
            "unit": "iter/sec",
            "range": "stddev: 0.00000255767515092443",
            "extra": "mean: 21.31311522579784 usec\nrounds: 7507"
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
        "date": 1782626812372,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 257.207567204286,
            "unit": "iter/sec",
            "range": "stddev: 0.00785320552583857",
            "extra": "mean: 3.8879104952839674 msec\nrounds: 212"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 185.47772022702134,
            "unit": "iter/sec",
            "range": "stddev: 0.00005630538582957567",
            "extra": "mean: 5.391483132184384 msec\nrounds: 174"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1372.0251761496713,
            "unit": "iter/sec",
            "range": "stddev: 0.000019999115061059363",
            "extra": "mean: 728.8495993975201 usec\nrounds: 1328"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2398.432311082456,
            "unit": "iter/sec",
            "range": "stddev: 0.00031624085020193676",
            "extra": "mean: 416.9390127790105 usec\nrounds: 939"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.645611898499443,
            "unit": "iter/sec",
            "range": "stddev: 0.0014590196238614178",
            "extra": "mean: 115.66561299999633 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45921.99939667613,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029783877868268372",
            "extra": "mean: 21.77605533596128 usec\nrounds: 7590"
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
        "date": 1782714507857,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 265.3392825725311,
            "unit": "iter/sec",
            "range": "stddev: 0.007585123065427332",
            "extra": "mean: 3.7687597188955535 msec\nrounds: 217"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 189.07613174751316,
            "unit": "iter/sec",
            "range": "stddev: 0.000050594978176185075",
            "extra": "mean: 5.288874860923066 msec\nrounds: 151"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1386.4199294922926,
            "unit": "iter/sec",
            "range": "stddev: 0.000012712351014888184",
            "extra": "mean: 721.2821878333791 usec\nrounds: 1315"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2442.7237074647896,
            "unit": "iter/sec",
            "range": "stddev: 0.0003186939983965439",
            "extra": "mean: 409.37908652708904 usec\nrounds: 809"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.378160110485515,
            "unit": "iter/sec",
            "range": "stddev: 0.0058349795766969685",
            "extra": "mean: 119.35794814287094 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45425.78258092277,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031906758823272408",
            "extra": "mean: 22.01393004553244 usec\nrounds: 7176"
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
        "date": 1782799088341,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 273.1763371397875,
            "unit": "iter/sec",
            "range": "stddev: 0.0075091060578891524",
            "extra": "mean: 3.660639169813191 msec\nrounds: 212"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 194.7583945603724,
            "unit": "iter/sec",
            "range": "stddev: 0.000049012021609191",
            "extra": "mean: 5.134566868130625 msec\nrounds: 182"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1440.3888883962518,
            "unit": "iter/sec",
            "range": "stddev: 0.000009697100865349924",
            "extra": "mean: 694.2569524494272 usec\nrounds: 1388"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2710.9031417448605,
            "unit": "iter/sec",
            "range": "stddev: 0.0002140460316504652",
            "extra": "mean: 368.88075586365454 usec\nrounds: 938"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.27783825492485,
            "unit": "iter/sec",
            "range": "stddev: 0.0008239252764281982",
            "extra": "mean: 97.29672477778371 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50230.76647199587,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015033960494195683",
            "extra": "mean: 19.908117479304433 usec\nrounds: 8061"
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
        "date": 1782886612311,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 276.6476630531363,
            "unit": "iter/sec",
            "range": "stddev: 0.0077480176135879195",
            "extra": "mean: 3.6147061173906536 msec\nrounds: 230"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 195.7376989371285,
            "unit": "iter/sec",
            "range": "stddev: 0.000039691233782594144",
            "extra": "mean: 5.108877878048433 msec\nrounds: 164"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1443.4111718504962,
            "unit": "iter/sec",
            "range": "stddev: 0.000010295498668545539",
            "extra": "mean: 692.8032839859276 usec\nrounds: 1405"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3417.068588593087,
            "unit": "iter/sec",
            "range": "stddev: 0.00017227238173857609",
            "extra": "mean: 292.6485009221694 usec\nrounds: 1084"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.5762276098733,
            "unit": "iter/sec",
            "range": "stddev: 0.00246785968496274",
            "extra": "mean: 94.55167162500011 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 51100.89331299125,
            "unit": "iter/sec",
            "range": "stddev: 0.000001338615958118143",
            "extra": "mean: 19.569129523334038 usec\nrounds: 6964"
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
        "date": 1782971102259,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 247.06013211379627,
            "unit": "iter/sec",
            "range": "stddev: 0.010373297548567655",
            "extra": "mean: 4.0475976089068 msec\nrounds: 202"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 181.31842787481324,
            "unit": "iter/sec",
            "range": "stddev: 0.0006397324725866122",
            "extra": "mean: 5.515159224138127 msec\nrounds: 174"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1463.9175091992524,
            "unit": "iter/sec",
            "range": "stddev: 0.00001780283178514204",
            "extra": "mean: 683.0985992830904 usec\nrounds: 1395"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2983.605200554994,
            "unit": "iter/sec",
            "range": "stddev: 0.00024982570837408916",
            "extra": "mean: 335.1649875841433 usec\nrounds: 886"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.077726734930424,
            "unit": "iter/sec",
            "range": "stddev: 0.0024985639851562505",
            "extra": "mean: 99.22872750001233 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 54753.997620355985,
            "unit": "iter/sec",
            "range": "stddev: 0.000001916449971022795",
            "extra": "mean: 18.263506656329117 usec\nrounds: 6235"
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
        "date": 1783057300461,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 375.0256996962253,
            "unit": "iter/sec",
            "range": "stddev: 0.0075993219273147875",
            "extra": "mean: 2.66648392579498 msec\nrounds: 283"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 309.64499217704935,
            "unit": "iter/sec",
            "range": "stddev: 0.00013399234679436453",
            "extra": "mean: 3.2295048370367905 msec\nrounds: 270"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1422.5252993411464,
            "unit": "iter/sec",
            "range": "stddev: 0.00004086184161816177",
            "extra": "mean: 702.9751952131592 usec\nrounds: 1337"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2350.5839555722755,
            "unit": "iter/sec",
            "range": "stddev: 0.00031447423365772373",
            "extra": "mean: 425.4261999999651 usec\nrounds: 1010"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.95926145869171,
            "unit": "iter/sec",
            "range": "stddev: 0.001247655333917489",
            "extra": "mean: 111.61634299999841 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46468.7045181251,
            "unit": "iter/sec",
            "range": "stddev: 0.000003319383286641415",
            "extra": "mean: 21.51985966404444 usec\nrounds: 7083"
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
        "date": 1783142659249,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 368.3856553934517,
            "unit": "iter/sec",
            "range": "stddev: 0.007370786141135773",
            "extra": "mean: 2.714546523077716 msec\nrounds: 260"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 309.69018888616154,
            "unit": "iter/sec",
            "range": "stddev: 0.000051934583908226174",
            "extra": "mean: 3.229033517647497 msec\nrounds: 255"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1403.7765947966784,
            "unit": "iter/sec",
            "range": "stddev: 0.00002625551747277249",
            "extra": "mean: 712.3640639875742 usec\nrounds: 1344"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2365.3123677339777,
            "unit": "iter/sec",
            "range": "stddev: 0.00031595257220501957",
            "extra": "mean: 422.77714082982726 usec\nrounds: 916"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.851082425993063,
            "unit": "iter/sec",
            "range": "stddev: 0.001278700276531751",
            "extra": "mean: 112.98053185713083 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45110.21533869873,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028733125361313543",
            "extra": "mean: 22.167927873803112 usec\nrounds: 7168"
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
        "date": 1783230689669,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 672.2294006189352,
            "unit": "iter/sec",
            "range": "stddev: 0.006144140419333638",
            "extra": "mean: 1.4875874204241586 msec\nrounds: 421"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 596.4423570197472,
            "unit": "iter/sec",
            "range": "stddev: 0.000018081607782804305",
            "extra": "mean: 1.6766079541981482 msec\nrounds: 524"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 2833.55914405197,
            "unit": "iter/sec",
            "range": "stddev: 0.000006606364740036063",
            "extra": "mean: 352.913050041372 usec\nrounds: 2378"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4028.6271636957704,
            "unit": "iter/sec",
            "range": "stddev: 0.00040341366506083803",
            "extra": "mean: 248.2235161922065 usec\nrounds: 1019"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.315191463367594,
            "unit": "iter/sec",
            "range": "stddev: 0.01264417867028242",
            "extra": "mean: 61.29256909091716 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 108621.51061946536,
            "unit": "iter/sec",
            "range": "stddev: 8.034381621375544e-7",
            "extra": "mean: 9.206279624514782 usec\nrounds: 7578"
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
        "date": 1783318365130,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 360.77423380491683,
            "unit": "iter/sec",
            "range": "stddev: 0.008732512062753016",
            "extra": "mean: 2.771816571969313 msec\nrounds: 264"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 309.8414812101653,
            "unit": "iter/sec",
            "range": "stddev: 0.0000670920342623552",
            "extra": "mean: 3.227456814672599 msec\nrounds: 259"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1384.829918467264,
            "unit": "iter/sec",
            "range": "stddev: 0.00001623488287964671",
            "extra": "mean: 722.1103376411772 usec\nrounds: 1238"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2138.8386490251696,
            "unit": "iter/sec",
            "range": "stddev: 0.00030459963235603447",
            "extra": "mean: 467.5434495518283 usec\nrounds: 892"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.406042014181132,
            "unit": "iter/sec",
            "range": "stddev: 0.0014726900505672492",
            "extra": "mean: 118.96205114285456 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 43042.11076516603,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030605224736340324",
            "extra": "mean: 23.233061349056793 usec\nrounds: 6895"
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
        "date": 1783403562361,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 598.1584893022629,
            "unit": "iter/sec",
            "range": "stddev: 0.008027015633158482",
            "extra": "mean: 1.6717977223168317 msec\nrounds: 587"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 582.7702849549262,
            "unit": "iter/sec",
            "range": "stddev: 0.0001044077683249778",
            "extra": "mean: 1.7159419857471696 msec\nrounds: 421"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 2784.442492300878,
            "unit": "iter/sec",
            "range": "stddev: 0.000028152087787053066",
            "extra": "mean: 359.1383204232265 usec\nrounds: 2737"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1678.3744045680403,
            "unit": "iter/sec",
            "range": "stddev: 0.005196912070970772",
            "extra": "mean: 595.8146151885388 usec\nrounds: 1185"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.54929647516317,
            "unit": "iter/sec",
            "range": "stddev: 0.009259309872234915",
            "extra": "mean: 60.42552935714087 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 104729.62760615797,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010768111591009002",
            "extra": "mean: 9.548396407562528 usec\nrounds: 9576"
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
        "date": 1783486701753,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 386.29951235562055,
            "unit": "iter/sec",
            "range": "stddev: 0.0072800037400906166",
            "extra": "mean: 2.5886649297124085 msec\nrounds: 313"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 332.92721462004175,
            "unit": "iter/sec",
            "range": "stddev: 0.0000326013013161544",
            "extra": "mean: 3.0036595270268465 msec\nrounds: 296"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1442.9021585386763,
            "unit": "iter/sec",
            "range": "stddev: 0.000013426672984788853",
            "extra": "mean: 693.047684544853 usec\nrounds: 1417"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3459.8305415141404,
            "unit": "iter/sec",
            "range": "stddev: 0.0001642500806940122",
            "extra": "mean: 289.0314967745113 usec\nrounds: 1085"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.173171818066654,
            "unit": "iter/sec",
            "range": "stddev: 0.001139031928677258",
            "extra": "mean: 89.5001004444443 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50195.64869589158,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014722440737535018",
            "extra": "mean: 19.922045555352057 usec\nrounds: 9022"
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
        "date": 1783662576089,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 394.0477526488634,
            "unit": "iter/sec",
            "range": "stddev: 0.00571932286248944",
            "extra": "mean: 2.537763490028331 msec\nrounds: 351"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 259.7021733390708,
            "unit": "iter/sec",
            "range": "stddev: 0.006581568842787328",
            "extra": "mean: 3.8505646184731233 msec\nrounds: 249"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1386.318806421105,
            "unit": "iter/sec",
            "range": "stddev: 0.000012998965194777394",
            "extra": "mean: 721.3348007458555 usec\nrounds: 1340"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2398.391045458247,
            "unit": "iter/sec",
            "range": "stddev: 0.00028800543134161713",
            "extra": "mean: 416.94618644180923 usec\nrounds: 944"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 7.778434865384293,
            "unit": "iter/sec",
            "range": "stddev: 0.001139381519953527",
            "extra": "mean: 128.56056742857294 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45506.31549226255,
            "unit": "iter/sec",
            "range": "stddev: 0.000002621700701810088",
            "extra": "mean: 21.974971807375404 usec\nrounds: 8300"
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
        "date": 1783745633282,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 374.1436982948598,
            "unit": "iter/sec",
            "range": "stddev: 0.007872971866426954",
            "extra": "mean: 2.6727698597021607 msec\nrounds: 335"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 302.68090962710363,
            "unit": "iter/sec",
            "range": "stddev: 0.00004783765780210746",
            "extra": "mean: 3.3038092862611608 msec\nrounds: 262"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1390.6454382114157,
            "unit": "iter/sec",
            "range": "stddev: 0.000011990330484649926",
            "extra": "mean: 719.0905550203754 usec\nrounds: 1245"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2411.3809490971316,
            "unit": "iter/sec",
            "range": "stddev: 0.0002879007359512029",
            "extra": "mean: 414.70013287382886 usec\nrounds: 1016"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 7.771401751358754,
            "unit": "iter/sec",
            "range": "stddev: 0.0025654876166256117",
            "extra": "mean: 128.67691466666997 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45062.2167699903,
            "unit": "iter/sec",
            "range": "stddev: 0.000002958556311141446",
            "extra": "mean: 22.19154031201504 usec\nrounds: 7566"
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
        "date": 1783832745721,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 393.45307787240887,
            "unit": "iter/sec",
            "range": "stddev: 0.004564671834458179",
            "extra": "mean: 2.541599128941839 msec\nrounds: 349"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 284.8941500713567,
            "unit": "iter/sec",
            "range": "stddev: 0.004997828091682178",
            "extra": "mean: 3.5100755833334327 msec\nrounds: 276"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1378.0568344993883,
            "unit": "iter/sec",
            "range": "stddev: 0.00001551455480051466",
            "extra": "mean: 725.6594756944648 usec\nrounds: 1337"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2462.6650243244308,
            "unit": "iter/sec",
            "range": "stddev: 0.00026726317017888396",
            "extra": "mean: 406.0641581874597 usec\nrounds: 1081"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 7.74575293644265,
            "unit": "iter/sec",
            "range": "stddev: 0.0008708478725717606",
            "extra": "mean: 129.10300757143236 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46116.44814427807,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026812765261478473",
            "extra": "mean: 21.68423719171607 usec\nrounds: 8959"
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
        "date": 1783919529931,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 405.78516316513236,
            "unit": "iter/sec",
            "range": "stddev: 0.004822012723060381",
            "extra": "mean: 2.4643582140854536 msec\nrounds: 355"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 318.8203053573273,
            "unit": "iter/sec",
            "range": "stddev: 0.000049353196639719075",
            "extra": "mean: 3.136563083330657 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1378.370489430481,
            "unit": "iter/sec",
            "range": "stddev: 0.000025263547507413164",
            "extra": "mean: 725.4943483396709 usec\nrounds: 1355"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1928.4449486822093,
            "unit": "iter/sec",
            "range": "stddev: 0.0004209992417321145",
            "extra": "mean: 518.5525263157466 usec\nrounds: 1026"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 7.370901516171466,
            "unit": "iter/sec",
            "range": "stddev: 0.0033241565578358088",
            "extra": "mean: 135.66861499994806 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45788.7175600576,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024769696734893235",
            "extra": "mean: 21.839441095688596 usec\nrounds: 8955"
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
        "date": 1784003953784,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 382.65523697022456,
            "unit": "iter/sec",
            "range": "stddev: 0.005717982420694665",
            "extra": "mean: 2.6133184741381514 msec\nrounds: 348"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 289.9247495573673,
            "unit": "iter/sec",
            "range": "stddev: 0.0000388802261451934",
            "extra": "mean: 3.449170867705209 msec\nrounds: 257"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1387.1663419257663,
            "unit": "iter/sec",
            "range": "stddev: 0.000013078901491455576",
            "extra": "mean: 720.894077210471 usec\nrounds: 1334"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2658.9819079345393,
            "unit": "iter/sec",
            "range": "stddev: 0.00024096166362137342",
            "extra": "mean: 376.08379245302433 usec\nrounds: 1007"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.549391394963136,
            "unit": "iter/sec",
            "range": "stddev: 0.0011530351522705629",
            "extra": "mean: 116.96739028571658 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44337.6451275579,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028085637888553606",
            "extra": "mean: 22.554197389668165 usec\nrounds: 8582"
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
        "date": 1784090362404,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 380.73706194514324,
            "unit": "iter/sec",
            "range": "stddev: 0.007652572740591693",
            "extra": "mean: 2.626484521604257 msec\nrounds: 324"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 311.4309547054859,
            "unit": "iter/sec",
            "range": "stddev: 0.0001564677298827747",
            "extra": "mean: 3.210984601532883 msec\nrounds: 261"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1484.315311142373,
            "unit": "iter/sec",
            "range": "stddev: 0.000015019436045520578",
            "extra": "mean: 673.7113014285155 usec\nrounds: 1400"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3055.1146552550017,
            "unit": "iter/sec",
            "range": "stddev: 0.0002354318029208987",
            "extra": "mean: 327.3199577894509 usec\nrounds: 995"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.889210825005078,
            "unit": "iter/sec",
            "range": "stddev: 0.002060931056802922",
            "extra": "mean: 101.12030350000012 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 53894.05275348355,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018230786725091444",
            "extra": "mean: 18.55492301857672 usec\nrounds: 6599"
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
        "date": 1784177472497,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 385.20966770177563,
            "unit": "iter/sec",
            "range": "stddev: 0.006037035774507636",
            "extra": "mean: 2.5959888441174512 msec\nrounds: 340"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 306.4963091256972,
            "unit": "iter/sec",
            "range": "stddev: 0.00011452656903905696",
            "extra": "mean: 3.2626820298507737 msec\nrounds: 268"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1391.1423751055943,
            "unit": "iter/sec",
            "range": "stddev: 0.000012760706758469152",
            "extra": "mean: 718.8336851029322 usec\nrounds: 1356"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2335.4147574246463,
            "unit": "iter/sec",
            "range": "stddev: 0.00038878644751726436",
            "extra": "mean: 428.189466911967 usec\nrounds: 816"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.464263038049987,
            "unit": "iter/sec",
            "range": "stddev: 0.003923318954923011",
            "extra": "mean: 118.14377642857161 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 43579.22772500554,
            "unit": "iter/sec",
            "range": "stddev: 0.000002741397323474228",
            "extra": "mean: 22.94671228022256 usec\nrounds: 7622"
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
        "date": 1784264038213,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 447.3530798110778,
            "unit": "iter/sec",
            "range": "stddev: 0.0028690619705767717",
            "extra": "mean: 2.2353707733996404 msec\nrounds: 406"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 330.31068604530276,
            "unit": "iter/sec",
            "range": "stddev: 0.000024234017495878853",
            "extra": "mean: 3.027452765675428 msec\nrounds: 303"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1196.8081374016099,
            "unit": "iter/sec",
            "range": "stddev: 0.00002276530960735833",
            "extra": "mean: 835.5558161319825 usec\nrounds: 1153"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3301.485963459245,
            "unit": "iter/sec",
            "range": "stddev: 0.00016529479472229215",
            "extra": "mean: 302.89391233764803 usec\nrounds: 1232"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 7.394602295899096,
            "unit": "iter/sec",
            "range": "stddev: 0.0020908817984759604",
            "extra": "mean: 135.23377728570753 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44467.3524124057,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015715164567030154",
            "extra": "mean: 22.488408815655404 usec\nrounds: 7600"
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
        "date": 1784349458351,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 393.81249614597573,
            "unit": "iter/sec",
            "range": "stddev: 0.003654453667865106",
            "extra": "mean: 2.5392795042982255 msec\nrounds: 349"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 308.74249814428583,
            "unit": "iter/sec",
            "range": "stddev: 0.000038466235035377615",
            "extra": "mean: 3.2389450950567427 msec\nrounds: 263"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1102.1427840671302,
            "unit": "iter/sec",
            "range": "stddev: 0.0000234763206618792",
            "extra": "mean: 907.3234561404081 usec\nrounds: 1083"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2350.4580454544007,
            "unit": "iter/sec",
            "range": "stddev: 0.0002782035103284006",
            "extra": "mean: 425.4489893720591 usec\nrounds: 1035"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.1536348348703,
            "unit": "iter/sec",
            "range": "stddev: 0.0033680277468473695",
            "extra": "mean: 162.50558033333107 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 36359.01913259055,
            "unit": "iter/sec",
            "range": "stddev: 0.000004248679011530551",
            "extra": "mean: 27.50349222439959 usec\nrounds: 7009"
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
        "date": 1784437170982,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 404.90069598179986,
            "unit": "iter/sec",
            "range": "stddev: 0.003193774068683555",
            "extra": "mean: 2.4697413709680305 msec\nrounds: 372"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 313.80145496864685,
            "unit": "iter/sec",
            "range": "stddev: 0.00044536698857868234",
            "extra": "mean: 3.186728372881235 msec\nrounds: 295"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1156.5085895648338,
            "unit": "iter/sec",
            "range": "stddev: 0.000014556874674283253",
            "extra": "mean: 864.6714853854011 usec\nrounds: 1129"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2530.028108150918,
            "unit": "iter/sec",
            "range": "stddev: 0.00025761225625457187",
            "extra": "mean: 395.25252576377676 usec\nrounds: 1048"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.4176649187573105,
            "unit": "iter/sec",
            "range": "stddev: 0.001201312886880979",
            "extra": "mean: 155.81991466666287 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 37639.96542959953,
            "unit": "iter/sec",
            "range": "stddev: 0.000003973657845988163",
            "extra": "mean: 26.567505803648118 usec\nrounds: 7323"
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
        "date": 1784524733571,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 394.96788247948643,
            "unit": "iter/sec",
            "range": "stddev: 0.003619667603575743",
            "extra": "mean: 2.5318514349124004 msec\nrounds: 361"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 309.72113242383847,
            "unit": "iter/sec",
            "range": "stddev: 0.000039636595641494737",
            "extra": "mean: 3.2287109122135975 msec\nrounds: 262"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1114.9909492518639,
            "unit": "iter/sec",
            "range": "stddev: 0.000023314570668959012",
            "extra": "mean: 896.8682666625945 usec\nrounds: 1110"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2282.5877302178583,
            "unit": "iter/sec",
            "range": "stddev: 0.00033642125648370965",
            "extra": "mean: 438.0992619742841 usec\nrounds: 939"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.9224010040959705,
            "unit": "iter/sec",
            "range": "stddev: 0.0036171427848843683",
            "extra": "mean: 168.85043740003312 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 35815.72175602168,
            "unit": "iter/sec",
            "range": "stddev: 0.000004270973457853698",
            "extra": "mean: 27.92069937364505 usec\nrounds: 6686"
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
        "date": 1784610014000,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 399.09357781027416,
            "unit": "iter/sec",
            "range": "stddev: 0.0036387890487739514",
            "extra": "mean: 2.5056780053609176 msec\nrounds: 373"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 314.18382754316,
            "unit": "iter/sec",
            "range": "stddev: 0.000034532127840391594",
            "extra": "mean: 3.1828500143363625 msec\nrounds: 279"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1105.123956396021,
            "unit": "iter/sec",
            "range": "stddev: 0.00007432114625782885",
            "extra": "mean: 904.8758686411556 usec\nrounds: 1081"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2529.8119030282646,
            "unit": "iter/sec",
            "range": "stddev: 0.0002778725539920787",
            "extra": "mean: 395.28630520038604 usec\nrounds: 1019"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.197754421560402,
            "unit": "iter/sec",
            "range": "stddev: 0.00682081944509168",
            "extra": "mean: 161.34876150001296 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 37495.31387521033,
            "unit": "iter/sec",
            "range": "stddev: 0.000003666213393124115",
            "extra": "mean: 26.669999438546917 usec\nrounds: 7120"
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
        "date": 1784696324433,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 344.41922916836154,
            "unit": "iter/sec",
            "range": "stddev: 0.0028600572008857014",
            "extra": "mean: 2.903438354515255 msec\nrounds: 299"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 261.7436565017258,
            "unit": "iter/sec",
            "range": "stddev: 0.00004459190274244625",
            "extra": "mean: 3.8205319409275025 msec\nrounds: 237"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 782.8292921988777,
            "unit": "iter/sec",
            "range": "stddev: 0.00013299394477900943",
            "extra": "mean: 1.2774177077496867 msec\nrounds: 787"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2288.8154484213096,
            "unit": "iter/sec",
            "range": "stddev: 0.0002907937451642039",
            "extra": "mean: 436.9072223318578 usec\nrounds: 1012"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.617062653743591,
            "unit": "iter/sec",
            "range": "stddev: 0.004026792296337639",
            "extra": "mean: 178.02899160000152 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30700.02094575058,
            "unit": "iter/sec",
            "range": "stddev: 0.000004662804945356342",
            "extra": "mean: 32.57326767845145 usec\nrounds: 6788"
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
        "date": 1784783066751,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 343.48620905286475,
            "unit": "iter/sec",
            "range": "stddev: 0.003178604645985609",
            "extra": "mean: 2.9113250361853495 msec\nrounds: 304"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 259.3974363008775,
            "unit": "iter/sec",
            "range": "stddev: 0.0000581910936367023",
            "extra": "mean: 3.8550882162154094 msec\nrounds: 222"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 830.4363555955439,
            "unit": "iter/sec",
            "range": "stddev: 0.000014102758992033118",
            "extra": "mean: 1.2041862007388324 msec\nrounds: 812"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2351.901333034439,
            "unit": "iter/sec",
            "range": "stddev: 0.0003174648677557684",
            "extra": "mean: 425.1879047620562 usec\nrounds: 945"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.670207349776177,
            "unit": "iter/sec",
            "range": "stddev: 0.0020734160360720167",
            "extra": "mean: 176.3603935999754 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30414.280195820767,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030994716139134268",
            "extra": "mean: 32.879292015512185 usec\nrounds: 5736"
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
        "date": 1784869213875,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 336.94572172168455,
            "unit": "iter/sec",
            "range": "stddev: 0.0037763844260259097",
            "extra": "mean: 2.9678370596021244 msec\nrounds: 302"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 269.6597075139958,
            "unit": "iter/sec",
            "range": "stddev: 0.0000828776910647964",
            "extra": "mean: 3.708377529661521 msec\nrounds: 236"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 888.2479497497884,
            "unit": "iter/sec",
            "range": "stddev: 0.000015776844908447842",
            "extra": "mean: 1.1258117739328204 msec\nrounds: 867"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2906.3566613492576,
            "unit": "iter/sec",
            "range": "stddev: 0.00022356470482716786",
            "extra": "mean: 344.0733937780907 usec\nrounds: 1125"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.126484695109062,
            "unit": "iter/sec",
            "range": "stddev: 0.009817970432437982",
            "extra": "mean: 163.22574033333126 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 37721.957349777615,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018786721001973978",
            "extra": "mean: 26.509759043717686 usec\nrounds: 6275"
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
        "date": 1784955378187,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 334.86074083189993,
            "unit": "iter/sec",
            "range": "stddev: 0.0037194183601718016",
            "extra": "mean: 2.986316035482941 msec\nrounds: 310"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 272.5391990726678,
            "unit": "iter/sec",
            "range": "stddev: 0.000040677718095040953",
            "extra": "mean: 3.6691969573645347 msec\nrounds: 258"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 872.2764824312945,
            "unit": "iter/sec",
            "range": "stddev: 0.000011738197598829282",
            "extra": "mean: 1.1464254971230017 msec\nrounds: 869"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2987.0309396658563,
            "unit": "iter/sec",
            "range": "stddev: 0.00023014524494396264",
            "extra": "mean: 334.7805965852717 usec\nrounds: 1113"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.342907546681577,
            "unit": "iter/sec",
            "range": "stddev: 0.0031088843450354227",
            "extra": "mean: 157.65640483332768 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 36929.91264937288,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019514791538477177",
            "extra": "mean: 27.078320208726012 usec\nrounds: 6705"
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
        "date": 1785042655521,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 291.82247517124273,
            "unit": "iter/sec",
            "range": "stddev: 0.0046640656921712485",
            "extra": "mean: 3.426740861591265 msec\nrounds: 289"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 247.3815243590196,
            "unit": "iter/sec",
            "range": "stddev: 0.0002743592034596889",
            "extra": "mean: 4.042339065502406 msec\nrounds: 229"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 778.8164337276648,
            "unit": "iter/sec",
            "range": "stddev: 0.000037167613690440965",
            "extra": "mean: 1.2839996136363994 msec\nrounds: 748"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2181.533204475105,
            "unit": "iter/sec",
            "range": "stddev: 0.0003947341739675523",
            "extra": "mean: 458.3932061857423 usec\nrounds: 873"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 4.946941504687333,
            "unit": "iter/sec",
            "range": "stddev: 0.007122109068177066",
            "extra": "mean: 202.14510300000086 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29504.721249431037,
            "unit": "iter/sec",
            "range": "stddev: 0.000003693297018619707",
            "extra": "mean: 33.892880788334296 usec\nrounds: 6241"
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
        "date": 1785129840463,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 482.8928318966375,
            "unit": "iter/sec",
            "range": "stddev: 0.0028660570993747398",
            "extra": "mean: 2.070852855844521 msec\nrounds: 437"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 372.4088736968235,
            "unit": "iter/sec",
            "range": "stddev: 0.00011967137634697203",
            "extra": "mean: 2.6852206556552027 msec\nrounds: 363"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1200.958923470327,
            "unit": "iter/sec",
            "range": "stddev: 0.000021495375084675132",
            "extra": "mean: 832.6679459696841 usec\nrounds: 1166"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 846.3001143831561,
            "unit": "iter/sec",
            "range": "stddev: 0.008059983019349211",
            "extra": "mean: 1.1816139251367954 msec\nrounds: 935"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 2.5431709784106395,
            "unit": "iter/sec",
            "range": "stddev: 0.20985185248739144",
            "extra": "mean: 393.2098975999452 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 51797.92735258191,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016032931901493656",
            "extra": "mean: 19.305791777982293 usec\nrounds: 7007"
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
        "date": 1785214516349,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 317.9093295900729,
            "unit": "iter/sec",
            "range": "stddev: 0.003862623403327349",
            "extra": "mean: 3.145550969798359 msec\nrounds: 298"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 268.88226371987474,
            "unit": "iter/sec",
            "range": "stddev: 0.00002765073953698181",
            "extra": "mean: 3.7190998995821234 msec\nrounds: 239"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 865.5889195637334,
            "unit": "iter/sec",
            "range": "stddev: 0.000018886810042882372",
            "extra": "mean: 1.1552828108104842 msec\nrounds: 851"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2750.866274871478,
            "unit": "iter/sec",
            "range": "stddev: 0.00025217099666044327",
            "extra": "mean: 363.5218509655547 usec\nrounds: 1087"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.186994515780981,
            "unit": "iter/sec",
            "range": "stddev: 0.002866019749445637",
            "extra": "mean: 161.62936583333476 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 37306.98936279317,
            "unit": "iter/sec",
            "range": "stddev: 0.00000242434415084609",
            "extra": "mean: 26.804628759385107 usec\nrounds: 6085"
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
        "date": 1785301199075,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 408.7093289494905,
            "unit": "iter/sec",
            "range": "stddev: 0.004066131229531185",
            "extra": "mean: 2.4467266322750927 msec\nrounds: 378"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 346.03847949935323,
            "unit": "iter/sec",
            "range": "stddev: 0.000023505741465617206",
            "extra": "mean: 2.8898520229507283 msec\nrounds: 305"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1086.8433174543015,
            "unit": "iter/sec",
            "range": "stddev: 0.00004588056016152357",
            "extra": "mean: 920.0958260867689 usec\nrounds: 1081"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1576.897514432428,
            "unit": "iter/sec",
            "range": "stddev: 0.0027484928049828087",
            "extra": "mean: 634.156621370495 usec\nrounds: 861"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 3.9859617647302854,
            "unit": "iter/sec",
            "range": "stddev: 0.1724899588953333",
            "extra": "mean: 250.88047980000283 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 48177.93050425163,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014598602702906444",
            "extra": "mean: 20.756391765556465 usec\nrounds: 7165"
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
        "date": 1785386844128,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 534.965127732182,
            "unit": "iter/sec",
            "range": "stddev: 0.003339513985316253",
            "extra": "mean: 1.8692807216036462 msec\nrounds: 449"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 427.995642830611,
            "unit": "iter/sec",
            "range": "stddev: 0.0001409348497207084",
            "extra": "mean: 2.336472384126052 msec\nrounds: 315"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1465.1797059091657,
            "unit": "iter/sec",
            "range": "stddev: 0.00003099630001164261",
            "extra": "mean: 682.5101357648721 usec\nrounds: 1289"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 255.48980954854835,
            "unit": "iter/sec",
            "range": "stddev: 0.021016103471858998",
            "extra": "mean: 3.914050434211073 msec\nrounds: 228"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 1.4290501921748697,
            "unit": "iter/sec",
            "range": "stddev: 0.3712173398588001",
            "extra": "mean: 699.7654844285778 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 60006.81517842581,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017702533115183884",
            "extra": "mean: 16.664773776554785 usec\nrounds: 8275"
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
        "date": 1785474799881,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 314.71536369956124,
            "unit": "iter/sec",
            "range": "stddev: 0.00439778061075499",
            "extra": "mean: 3.177474363643195 msec\nrounds: 143"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 277.0553435567382,
            "unit": "iter/sec",
            "range": "stddev: 0.000044062581370986284",
            "extra": "mean: 3.609387161288264 msec\nrounds: 248"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 818.0165525588005,
            "unit": "iter/sec",
            "range": "stddev: 0.000018694756415113635",
            "extra": "mean: 1.2224691503759249 msec\nrounds: 798"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1384.625633057,
            "unit": "iter/sec",
            "range": "stddev: 0.0004676857935061769",
            "extra": "mean: 722.2168766240322 usec\nrounds: 770"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.2360340039949,
            "unit": "iter/sec",
            "range": "stddev: 0.007588588174062037",
            "extra": "mean: 190.98424479998357 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30708.791336215265,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034424092667025874",
            "extra": "mean: 32.56396479599272 usec\nrounds: 6988"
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
        "date": 1785560658562,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 312.2301160934441,
            "unit": "iter/sec",
            "range": "stddev: 0.004339290425934985",
            "extra": "mean: 3.2027659999995657 msec\nrounds: 145"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 273.9219607629108,
            "unit": "iter/sec",
            "range": "stddev: 0.00003758292243693598",
            "extra": "mean: 3.650674802468779 msec\nrounds: 243"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 795.1411180364657,
            "unit": "iter/sec",
            "range": "stddev: 0.000016374330743718508",
            "extra": "mean: 1.257638395646569 msec\nrounds: 781"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1154.3607789383354,
            "unit": "iter/sec",
            "range": "stddev: 0.0005007295401267244",
            "extra": "mean: 866.2802983653854 usec\nrounds: 734"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.057765979345022,
            "unit": "iter/sec",
            "range": "stddev: 0.001620350734805623",
            "extra": "mean: 197.7157511999991 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30115.091667158405,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034905300763428977",
            "extra": "mean: 33.20594242422765 usec\nrounds: 6930"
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
        "date": 1785647219803,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 298.9434588607079,
            "unit": "iter/sec",
            "range": "stddev: 0.005030809882768368",
            "extra": "mean: 3.345114169117673 msec\nrounds: 136"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 272.4935061220501,
            "unit": "iter/sec",
            "range": "stddev: 0.00004795745628334827",
            "extra": "mean: 3.6698122250006904 msec\nrounds: 240"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 792.2845410456868,
            "unit": "iter/sec",
            "range": "stddev: 0.00002463481047004929",
            "extra": "mean: 1.2621728030691632 msec\nrounds: 782"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2394.3000892122595,
            "unit": "iter/sec",
            "range": "stddev: 0.0002797277618307078",
            "extra": "mean: 417.65859029350264 usec\nrounds: 886"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.695713379454723,
            "unit": "iter/sec",
            "range": "stddev: 0.003502930815761945",
            "extra": "mean: 175.57063239999877 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30302.4062629752,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036865881020705064",
            "extra": "mean: 33.0006795936151 usec\nrounds: 6498"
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
        "date": 1785734072239,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 268.83352589721517,
            "unit": "iter/sec",
            "range": "stddev: 0.004521068662421703",
            "extra": "mean: 3.719774148936827 msec\nrounds: 94"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 272.6183520737741,
            "unit": "iter/sec",
            "range": "stddev: 0.0001917760768813462",
            "extra": "mean: 3.6681316294120467 msec\nrounds: 170"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 789.6810545836261,
            "unit": "iter/sec",
            "range": "stddev: 0.00001790046543303286",
            "extra": "mean: 1.2663340397944187 msec\nrounds: 779"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2422.094580389675,
            "unit": "iter/sec",
            "range": "stddev: 0.00026665042703619455",
            "extra": "mean: 412.86579314302276 usec\nrounds: 875"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.763960686864758,
            "unit": "iter/sec",
            "range": "stddev: 0.0012066593596611374",
            "extra": "mean: 173.4918147999963 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30372.311087886606,
            "unit": "iter/sec",
            "range": "stddev: 0.0000038087968146502184",
            "extra": "mean: 32.92472532321817 usec\nrounds: 6808"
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
        "date": 1785819274588,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 288.3285517113781,
            "unit": "iter/sec",
            "range": "stddev: 0.005497068672933877",
            "extra": "mean: 3.4682656090230615 msec\nrounds: 133"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 273.14472784469,
            "unit": "iter/sec",
            "range": "stddev: 0.00013911244839292565",
            "extra": "mean: 3.661062792208091 msec\nrounds: 231"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 791.5854608448477,
            "unit": "iter/sec",
            "range": "stddev: 0.0000154929727313234",
            "extra": "mean: 1.2632874774287977 msec\nrounds: 775"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2201.3967574465246,
            "unit": "iter/sec",
            "range": "stddev: 0.00032264903809397946",
            "extra": "mean: 454.25705140037286 usec\nrounds: 681"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.713025042270191,
            "unit": "iter/sec",
            "range": "stddev: 0.0018594809836940066",
            "extra": "mean: 175.0386165999771 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30385.761629588163,
            "unit": "iter/sec",
            "range": "stddev: 0.00000357141802973476",
            "extra": "mean: 32.910150885480824 usec\nrounds: 6707"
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
        "date": 1785905695147,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 335.7639120889182,
            "unit": "iter/sec",
            "range": "stddev: 0.0038586878954895397",
            "extra": "mean: 2.97828314478054 msec\nrounds: 297"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 282.97659584836384,
            "unit": "iter/sec",
            "range": "stddev: 0.000026300964646565154",
            "extra": "mean: 3.5338611555559925 msec\nrounds: 270"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 881.8929298138371,
            "unit": "iter/sec",
            "range": "stddev: 0.000015972547589705505",
            "extra": "mean: 1.133924500575251 msec\nrounds: 869"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2845.080516583026,
            "unit": "iter/sec",
            "range": "stddev: 0.0002125081133728084",
            "extra": "mean: 351.48390148234233 usec\nrounds: 1147"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.9412992057375575,
            "unit": "iter/sec",
            "range": "stddev: 0.002320377712255143",
            "extra": "mean: 168.31335459999934 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 38464.71421709214,
            "unit": "iter/sec",
            "range": "stddev: 0.000001759152126406431",
            "extra": "mean: 25.997853366492475 usec\nrounds: 6431"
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
        "date": 1785992150268,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 412.6124507851821,
            "unit": "iter/sec",
            "range": "stddev: 0.0037119928491849813",
            "extra": "mean: 2.4235817365594445 msec\nrounds: 372"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 364.36634015635155,
            "unit": "iter/sec",
            "range": "stddev: 0.0000247836410904166",
            "extra": "mean: 2.7444906123076427 msec\nrounds: 325"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1130.0794742528756,
            "unit": "iter/sec",
            "range": "stddev: 0.000019679921665997438",
            "extra": "mean: 884.893516591942 usec\nrounds: 1115"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2545.540930998885,
            "unit": "iter/sec",
            "range": "stddev: 0.0005948356572624165",
            "extra": "mean: 392.84381084675556 usec\nrounds: 756"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.711762100036439,
            "unit": "iter/sec",
            "range": "stddev: 0.04559949923329865",
            "extra": "mean: 175.07731983333485 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 48999.59756009957,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014478335252913383",
            "extra": "mean: 20.40833088013566 usec\nrounds: 6658"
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
        "date": 1786076548484,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 444.32763878675036,
            "unit": "iter/sec",
            "range": "stddev: 0.0027799475520119588",
            "extra": "mean: 2.250591484091625 msec\nrounds: 440"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 342.459406495544,
            "unit": "iter/sec",
            "range": "stddev: 0.00013107730464814686",
            "extra": "mean: 2.920054117459354 msec\nrounds: 315"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1100.1116689504468,
            "unit": "iter/sec",
            "range": "stddev: 0.000043812875952425",
            "extra": "mean: 908.9986300700207 usec\nrounds: 1011"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1068.1592876792195,
            "unit": "iter/sec",
            "range": "stddev: 0.0026858782389088654",
            "extra": "mean: 936.1899592453963 usec\nrounds: 1006"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 4.340023456924027,
            "unit": "iter/sec",
            "range": "stddev: 0.032608412917264976",
            "extra": "mean: 230.41350120000175 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45163.790683474865,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024062639729396254",
            "extra": "mean: 22.141631268473077 usec\nrounds: 7458"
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
        "date": 1786159252505,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 338.3490303444971,
            "unit": "iter/sec",
            "range": "stddev: 0.003455567890625066",
            "extra": "mean: 2.9555279025975905 msec\nrounds: 308"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 280.9649810201375,
            "unit": "iter/sec",
            "range": "stddev: 0.00007238123211708998",
            "extra": "mean: 3.5591624136544175 msec\nrounds: 249"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 854.5627671869979,
            "unit": "iter/sec",
            "range": "stddev: 0.00001925940578233627",
            "extra": "mean: 1.1701890585424688 msec\nrounds: 837"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2411.378577764407,
            "unit": "iter/sec",
            "range": "stddev: 0.00030735967533002427",
            "extra": "mean: 414.7005406870213 usec\nrounds: 1106"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.471663458168603,
            "unit": "iter/sec",
            "range": "stddev: 0.002259292353072102",
            "extra": "mean: 182.75977820001117 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31392.43672063666,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036568588351219003",
            "extra": "mean: 31.854806586027877 usec\nrounds: 6954"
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
        "date": 1786246108447,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 412.93744611426473,
            "unit": "iter/sec",
            "range": "stddev: 0.003803630212545554",
            "extra": "mean: 2.421674298153353 msec\nrounds: 379"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 359.2055597379556,
            "unit": "iter/sec",
            "range": "stddev: 0.000032850355910429626",
            "extra": "mean: 2.783921275409855 msec\nrounds: 305"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1125.8452094606905,
            "unit": "iter/sec",
            "range": "stddev: 0.00014205182249237878",
            "extra": "mean: 888.2215704226571 usec\nrounds: 1136"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2194.3514978959033,
            "unit": "iter/sec",
            "range": "stddev: 0.0010813774803382944",
            "extra": "mean: 455.7155045392087 usec\nrounds: 771"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 2.758587131537849,
            "unit": "iter/sec",
            "range": "stddev: 0.14678806832564717",
            "extra": "mean: 362.50440979999894 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 48441.94820302116,
            "unit": "iter/sec",
            "range": "stddev: 0.00000256137772583782",
            "extra": "mean: 20.64326553938294 usec\nrounds: 6387"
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
        "date": 1786333121204,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 332.47062077839905,
            "unit": "iter/sec",
            "range": "stddev: 0.0035410976712013315",
            "extra": "mean: 3.007784560508665 msec\nrounds: 314"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 272.33050515004874,
            "unit": "iter/sec",
            "range": "stddev: 0.000034028995796353484",
            "extra": "mean: 3.6720087580677743 msec\nrounds: 248"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 791.5496870448733,
            "unit": "iter/sec",
            "range": "stddev: 0.00001583782132867606",
            "extra": "mean: 1.2633445712464915 msec\nrounds: 779"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2346.3236932228315,
            "unit": "iter/sec",
            "range": "stddev: 0.00025699466514481013",
            "extra": "mean: 426.1986540426712 usec\nrounds: 977"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.328693152807552,
            "unit": "iter/sec",
            "range": "stddev: 0.006755447415831693",
            "extra": "mean: 187.66327339999407 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30208.930716935574,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034059541281258163",
            "extra": "mean: 33.10279365298373 usec\nrounds: 7153"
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
        "date": 1786419098444,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 322.49988515464196,
            "unit": "iter/sec",
            "range": "stddev: 0.003597280067543652",
            "extra": "mean: 3.1007762980147726 msec\nrounds: 302"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 267.3766070545137,
            "unit": "iter/sec",
            "range": "stddev: 0.0000416184378825019",
            "extra": "mean: 3.7400429716580117 msec\nrounds: 247"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 782.8664067241506,
            "unit": "iter/sec",
            "range": "stddev: 0.00003956212935036512",
            "extra": "mean: 1.2773571472870187 msec\nrounds: 774"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2315.4698986522235,
            "unit": "iter/sec",
            "range": "stddev: 0.00029008077762061955",
            "extra": "mean: 431.8777802216625 usec\nrounds: 1001"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.256217999454828,
            "unit": "iter/sec",
            "range": "stddev: 0.00750295224681471",
            "extra": "mean: 190.25086100000408 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30313.047906051983,
            "unit": "iter/sec",
            "range": "stddev: 0.00000406947731203278",
            "extra": "mean: 32.98909443548072 usec\nrounds: 6703"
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
        "date": 1786506616788,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 347.8247778940138,
            "unit": "iter/sec",
            "range": "stddev: 0.0029916643372211436",
            "extra": "mean: 2.8750108202605147 msec\nrounds: 306"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 271.53836853008795,
            "unit": "iter/sec",
            "range": "stddev: 0.00011976760001746031",
            "extra": "mean: 3.6827208081615717 msec\nrounds: 245"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 822.5542678117321,
            "unit": "iter/sec",
            "range": "stddev: 0.00006904716377615998",
            "extra": "mean: 1.2157252586632765 msec\nrounds: 808"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2401.6373574888044,
            "unit": "iter/sec",
            "range": "stddev: 0.00029610477027863953",
            "extra": "mean: 416.3825970152372 usec\nrounds: 938"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.389225441646433,
            "unit": "iter/sec",
            "range": "stddev: 0.0012917472600293633",
            "extra": "mean: 185.5554218000009 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31014.009306556934,
            "unit": "iter/sec",
            "range": "stddev: 0.00000375115901866472",
            "extra": "mean: 32.24349325866042 usec\nrounds: 6972"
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
        "date": 1786593173268,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 320.6978592017939,
            "unit": "iter/sec",
            "range": "stddev: 0.004092928926484818",
            "extra": "mean: 3.1181997986795613 msec\nrounds: 303"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 271.94262190786094,
            "unit": "iter/sec",
            "range": "stddev: 0.00003674347915868561",
            "extra": "mean: 3.6772462991800454 msec\nrounds: 244"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 785.5327274584307,
            "unit": "iter/sec",
            "range": "stddev: 0.00004132917538354572",
            "extra": "mean: 1.2730214350654392 msec\nrounds: 770"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2326.9737141693818,
            "unit": "iter/sec",
            "range": "stddev: 0.000337372896243296",
            "extra": "mean: 429.74271428629015 usec\nrounds: 959"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.419940196726667,
            "unit": "iter/sec",
            "range": "stddev: 0.0018825094098811274",
            "extra": "mean: 184.50388080000266 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30129.786838724314,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036716378898466414",
            "extra": "mean: 33.18974692229651 usec\nrounds: 6417"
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
        "date": 1786679444065,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 331.1425226404886,
            "unit": "iter/sec",
            "range": "stddev: 0.003577105586365868",
            "extra": "mean: 3.0198477441861784 msec\nrounds: 301"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 275.578324320174,
            "unit": "iter/sec",
            "range": "stddev: 0.000030442648657268893",
            "extra": "mean: 3.6287324210527325 msec\nrounds: 247"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 827.3724430415397,
            "unit": "iter/sec",
            "range": "stddev: 0.000016294418667762853",
            "extra": "mean: 1.2086455240445968 msec\nrounds: 811"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 965.8979778867672,
            "unit": "iter/sec",
            "range": "stddev: 0.007601608064335984",
            "extra": "mean: 1.0353060290982725 msec\nrounds: 1031"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.471726241184142,
            "unit": "iter/sec",
            "range": "stddev: 0.0014816407449519987",
            "extra": "mean: 182.75768119999896 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30662.14145617868,
            "unit": "iter/sec",
            "range": "stddev: 0.0000038858367190833455",
            "extra": "mean: 32.61350814094857 usec\nrounds: 6756"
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
        "date": 1786761908474,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 341.9212477408762,
            "unit": "iter/sec",
            "range": "stddev: 0.003158465248447186",
            "extra": "mean: 2.9246500666663637 msec\nrounds: 300"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 271.5036982433546,
            "unit": "iter/sec",
            "range": "stddev: 0.00004806745137460454",
            "extra": "mean: 3.683191081631892 msec\nrounds: 245"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 823.5739530390996,
            "unit": "iter/sec",
            "range": "stddev: 0.00002438410674652233",
            "extra": "mean: 1.214220042183054 msec\nrounds: 806"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2252.406289681402,
            "unit": "iter/sec",
            "range": "stddev: 0.0003249300447178709",
            "extra": "mean: 443.9696357540574 usec\nrounds: 895"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.4413506442213055,
            "unit": "iter/sec",
            "range": "stddev: 0.0033624874387455255",
            "extra": "mean: 183.77790100000198 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30352.455036641855,
            "unit": "iter/sec",
            "range": "stddev: 0.000004152764504696673",
            "extra": "mean: 32.94626410920592 usec\nrounds: 6804"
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
        "date": 1786848884323,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 345.563106828492,
            "unit": "iter/sec",
            "range": "stddev: 0.0029558514911222876",
            "extra": "mean: 2.893827437708258 msec\nrounds: 297"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 275.78622649297523,
            "unit": "iter/sec",
            "range": "stddev: 0.000044113205226201365",
            "extra": "mean: 3.6259968915651113 msec\nrounds: 249"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 828.5886272816557,
            "unit": "iter/sec",
            "range": "stddev: 0.000011810763545296683",
            "extra": "mean: 1.206871500615079 msec\nrounds: 813"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2541.7565774906925,
            "unit": "iter/sec",
            "range": "stddev: 0.00026752757939135124",
            "extra": "mean: 393.4287055085478 usec\nrounds: 944"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.435638124961691,
            "unit": "iter/sec",
            "range": "stddev: 0.002380370890319033",
            "extra": "mean: 183.9710402000037 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30874.898237843987,
            "unit": "iter/sec",
            "range": "stddev: 0.000003475156203156412",
            "extra": "mean: 32.38877071906523 usec\nrounds: 7083"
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
        "date": 1786935246526,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 428.4688278103305,
            "unit": "iter/sec",
            "range": "stddev: 0.0027372382204094957",
            "extra": "mean: 2.3338920712399367 msec\nrounds: 379"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 330.6111692048003,
            "unit": "iter/sec",
            "range": "stddev: 0.0000762234813062697",
            "extra": "mean: 3.024701199312901 msec\nrounds: 291"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1025.6977237140077,
            "unit": "iter/sec",
            "range": "stddev: 0.000012000163622285643",
            "extra": "mean: 974.9461043737551 usec\nrounds: 1006"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2046.1463037001618,
            "unit": "iter/sec",
            "range": "stddev: 0.00051836594606018",
            "extra": "mean: 488.7236060254556 usec\nrounds: 863"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 4.169232148079129,
            "unit": "iter/sec",
            "range": "stddev: 0.05040700984936615",
            "extra": "mean: 239.85231920000558 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 43236.42111808985,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023028637151956987",
            "extra": "mean: 23.128648813664327 usec\nrounds: 7207"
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
        "date": 1787021294603,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 519.4386081067533,
            "unit": "iter/sec",
            "range": "stddev: 0.0022252911243488094",
            "extra": "mean: 1.9251553203655651 msec\nrounds: 437"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 396.0452657700103,
            "unit": "iter/sec",
            "range": "stddev: 0.0000267620507178569",
            "extra": "mean: 2.524963902941124 msec\nrounds: 340"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1235.4776048733552,
            "unit": "iter/sec",
            "range": "stddev: 0.00001752260127204486",
            "extra": "mean: 809.403582918451 usec\nrounds: 1206"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 849.5351787958466,
            "unit": "iter/sec",
            "range": "stddev: 0.012984988216880504",
            "extra": "mean: 1.1771142913910007 msec\nrounds: 755"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 1.082836367495484,
            "unit": "iter/sec",
            "range": "stddev: 0.8328441028295723",
            "extra": "mean: 923.5005675999986 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50429.6384458002,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031204208636203362",
            "extra": "mean: 19.829608754279704 usec\nrounds: 8156"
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
        "date": 1787107895428,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 349.39696301737774,
            "unit": "iter/sec",
            "range": "stddev: 0.003381260815093192",
            "extra": "mean: 2.862074104376985 msec\nrounds: 297"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 280.9445623911543,
            "unit": "iter/sec",
            "range": "stddev: 0.000027104602467057698",
            "extra": "mean: 3.5594210882348993 msec\nrounds: 238"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 861.1107303414683,
            "unit": "iter/sec",
            "range": "stddev: 0.000019317925403096632",
            "extra": "mean: 1.1612908360849898 msec\nrounds: 848"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2870.064886863416,
            "unit": "iter/sec",
            "range": "stddev: 0.0002450727663281886",
            "extra": "mean: 348.42417834422605 usec\nrounds: 942"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.602372756425144,
            "unit": "iter/sec",
            "range": "stddev: 0.001668503190044933",
            "extra": "mean: 64.09281559999869 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 36971.77357944851,
            "unit": "iter/sec",
            "range": "stddev: 0.000002164717211219609",
            "extra": "mean: 27.047661044745485 usec\nrounds: 6107"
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
        "date": 1787194113195,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 345.7983769345264,
            "unit": "iter/sec",
            "range": "stddev: 0.0029325663203375344",
            "extra": "mean: 2.8918585704910367 msec\nrounds: 305"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 274.87173516020795,
            "unit": "iter/sec",
            "range": "stddev: 0.000034093026298716494",
            "extra": "mean: 3.6380604918041275 msec\nrounds: 244"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 865.2770679437848,
            "unit": "iter/sec",
            "range": "stddev: 0.000022492856667867294",
            "extra": "mean: 1.1556991824322425 msec\nrounds: 888"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2851.377995974288,
            "unit": "iter/sec",
            "range": "stddev: 0.00025409391219778724",
            "extra": "mean: 350.70762326560975 usec\nrounds: 937"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.863917401324779,
            "unit": "iter/sec",
            "range": "stddev: 0.0017373944381843258",
            "extra": "mean: 63.03613254545129 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 37884.234525967964,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020507062253610606",
            "extra": "mean: 26.39620445054906 usec\nrounds: 6471"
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
        "date": 1787281008163,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 345.85073606083023,
            "unit": "iter/sec",
            "range": "stddev: 0.0032527182873556475",
            "extra": "mean: 2.8914207654718256 msec\nrounds: 307"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 277.0934824287294,
            "unit": "iter/sec",
            "range": "stddev: 0.00005132030262816248",
            "extra": "mean: 3.6088903688205938 msec\nrounds: 263"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 827.2877142912032,
            "unit": "iter/sec",
            "range": "stddev: 0.00008272204600382843",
            "extra": "mean: 1.208769310513419 msec\nrounds: 818"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2304.083710081661,
            "unit": "iter/sec",
            "range": "stddev: 0.0003528947768733221",
            "extra": "mean: 434.01200903614654 usec\nrounds: 996"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.6376489785807,
            "unit": "iter/sec",
            "range": "stddev: 0.0025877561695575105",
            "extra": "mean: 73.32642170000128 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31269.967213747546,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037136665939593584",
            "extra": "mean: 31.979566629042047 usec\nrounds: 7084"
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
        "date": 1787366750979,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 342.0328526830622,
            "unit": "iter/sec",
            "range": "stddev: 0.003239175372092191",
            "extra": "mean: 2.9236957565787685 msec\nrounds: 304"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 272.4917842821279,
            "unit": "iter/sec",
            "range": "stddev: 0.00006066380435171743",
            "extra": "mean: 3.669835414063849 msec\nrounds: 256"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 792.8209075300284,
            "unit": "iter/sec",
            "range": "stddev: 0.000023374594682216916",
            "extra": "mean: 1.261318906328318 msec\nrounds: 790"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2356.9816345093354,
            "unit": "iter/sec",
            "range": "stddev: 0.0003936579200605561",
            "extra": "mean: 424.2714433403615 usec\nrounds: 1006"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.356879535134006,
            "unit": "iter/sec",
            "range": "stddev: 0.00247117624982159",
            "extra": "mean: 74.86778610000897 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31240.91047950079,
            "unit": "iter/sec",
            "range": "stddev: 0.000003757437698971144",
            "extra": "mean: 32.00931037705081 usec\nrounds: 6505"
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
        "date": 1787453786461,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 354.7304239287858,
            "unit": "iter/sec",
            "range": "stddev: 0.002940774390020911",
            "extra": "mean: 2.819042102238053 msec\nrounds: 313"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 281.1530332151057,
            "unit": "iter/sec",
            "range": "stddev: 0.000041432918294631246",
            "extra": "mean: 3.5567818300395713 msec\nrounds: 253"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 852.3921634885936,
            "unit": "iter/sec",
            "range": "stddev: 0.000019622583585599844",
            "extra": "mean: 1.1731689272075079 msec\nrounds: 838"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1750.4815832802535,
            "unit": "iter/sec",
            "range": "stddev: 0.0003409643605656005",
            "extra": "mean: 571.2713630074788 usec\nrounds: 1157"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.400038346373604,
            "unit": "iter/sec",
            "range": "stddev: 0.004224006484192095",
            "extra": "mean: 80.64491190000638 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31235.90431043667,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031642604867927766",
            "extra": "mean: 32.01444049967447 usec\nrounds: 7042"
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
        "date": 1787540223314,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 342.29926351741153,
            "unit": "iter/sec",
            "range": "stddev: 0.0028748484620317117",
            "extra": "mean: 2.9214202500004314 msec\nrounds: 312"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 275.3032958239576,
            "unit": "iter/sec",
            "range": "stddev: 0.0001147593950121128",
            "extra": "mean: 3.632357531380405 msec\nrounds: 239"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 789.1119037348002,
            "unit": "iter/sec",
            "range": "stddev: 0.00002199616002094652",
            "extra": "mean: 1.267247389460334 msec\nrounds: 778"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2468.7592832406726,
            "unit": "iter/sec",
            "range": "stddev: 0.0002565046853140793",
            "extra": "mean: 405.06176798546653 usec\nrounds: 1112"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.756403621361617,
            "unit": "iter/sec",
            "range": "stddev: 0.0021702209579937837",
            "extra": "mean: 72.69341810000043 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29930.692879098686,
            "unit": "iter/sec",
            "range": "stddev: 0.000003987418109673639",
            "extra": "mean: 33.41051956395984 usec\nrounds: 7156"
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
        "date": 1787626222478,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 551.6563300852671,
            "unit": "iter/sec",
            "range": "stddev: 0.003940516632872577",
            "extra": "mean: 1.8127227867491966 msec\nrounds: 483"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 500.82665051601947,
            "unit": "iter/sec",
            "range": "stddev: 0.00014611095973236888",
            "extra": "mean: 1.9966988557211653 msec\nrounds: 402"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1451.9763408073386,
            "unit": "iter/sec",
            "range": "stddev: 0.00002393597220374374",
            "extra": "mean: 688.7164562502255 usec\nrounds: 1440"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 561.0877771331426,
            "unit": "iter/sec",
            "range": "stddev: 0.005176519986423102",
            "extra": "mean: 1.7822523333326974 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.001664091691295,
            "unit": "iter/sec",
            "range": "stddev: 0.17024479300965842",
            "extra": "mean: 166.62045471428502 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 68873.29281544183,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010794175355990208",
            "extra": "mean: 14.519416149880868 usec\nrounds: 8062"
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
        "date": 1787713162072,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 490.36050749838375,
            "unit": "iter/sec",
            "range": "stddev: 0.002564388854483866",
            "extra": "mean: 2.039315941452108 msec\nrounds: 427"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 372.6140743637379,
            "unit": "iter/sec",
            "range": "stddev: 0.00017676740238820268",
            "extra": "mean: 2.6837418895342675 msec\nrounds: 344"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1158.9128269571,
            "unit": "iter/sec",
            "range": "stddev: 0.00006102500279992917",
            "extra": "mean: 862.8776701226533 usec\nrounds: 1061"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1980.3811343583425,
            "unit": "iter/sec",
            "range": "stddev: 0.00234955230801395",
            "extra": "mean: 504.9533055282347 usec\nrounds: 1031"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.773203668255482,
            "unit": "iter/sec",
            "range": "stddev: 0.003801683361973327",
            "extra": "mean: 67.69012479999788 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 49986.72964834061,
            "unit": "iter/sec",
            "range": "stddev: 0.000002303541650530905",
            "extra": "mean: 20.005309549855628 usec\nrounds: 8199"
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
        "date": 1787832152188,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 345.10903822660345,
            "unit": "iter/sec",
            "range": "stddev: 0.0036140036640866014",
            "extra": "mean: 2.8976349189191213 msec\nrounds: 296"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 279.0720317472175,
            "unit": "iter/sec",
            "range": "stddev: 0.000026449578901803993",
            "extra": "mean: 3.583304259259475 msec\nrounds: 243"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 858.2309956681205,
            "unit": "iter/sec",
            "range": "stddev: 0.000012038320826126964",
            "extra": "mean: 1.1651874670659204 msec\nrounds: 835"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3096.813910357359,
            "unit": "iter/sec",
            "range": "stddev: 0.0002448745446080361",
            "extra": "mean: 322.9125252426305 usec\nrounds: 1030"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.996282673312038,
            "unit": "iter/sec",
            "range": "stddev: 0.0010631202654490385",
            "extra": "mean: 62.51452418182039 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 37984.07788635396,
            "unit": "iter/sec",
            "range": "stddev: 0.000002200813710287903",
            "extra": "mean: 26.32682049020484 usec\nrounds: 6774"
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
        "date": 1787923698769,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 339.14482152219205,
            "unit": "iter/sec",
            "range": "stddev: 0.00006349814645897022",
            "extra": "mean: 2.9485928622223256 msec\nrounds: 225"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 221.11818875315888,
            "unit": "iter/sec",
            "range": "stddev: 0.00018283213463574953",
            "extra": "mean: 4.52246830366511 msec\nrounds: 191"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 737.2509845697564,
            "unit": "iter/sec",
            "range": "stddev: 0.000020281731552259963",
            "extra": "mean: 1.3563901858789356 msec\nrounds: 694"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2223.539741021038,
            "unit": "iter/sec",
            "range": "stddev: 0.00035859756019190686",
            "extra": "mean: 449.73336052937157 usec\nrounds: 907"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.121742150260916,
            "unit": "iter/sec",
            "range": "stddev: 0.002623715289089926",
            "extra": "mean: 76.2093926666678 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28180.5134678686,
            "unit": "iter/sec",
            "range": "stddev: 0.000004163913571167615",
            "extra": "mean: 35.485513815786184 usec\nrounds: 6261"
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
        "date": 1787991723144,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 357.5227678119845,
            "unit": "iter/sec",
            "range": "stddev: 0.00002513729177242229",
            "extra": "mean: 2.7970246653658823 msec\nrounds: 254"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 247.85190438774018,
            "unit": "iter/sec",
            "range": "stddev: 0.00004020650166400703",
            "extra": "mean: 4.034667405401886 msec\nrounds: 222"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 761.4281045038015,
            "unit": "iter/sec",
            "range": "stddev: 0.00003410046959757867",
            "extra": "mean: 1.3133216308736966 msec\nrounds: 745"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2277.553607565802,
            "unit": "iter/sec",
            "range": "stddev: 0.0002999861814670654",
            "extra": "mean: 439.0676016046786 usec\nrounds: 994"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.577820474924748,
            "unit": "iter/sec",
            "range": "stddev: 0.001915436475485532",
            "extra": "mean: 73.64952289999565 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29411.825100756094,
            "unit": "iter/sec",
            "range": "stddev: 0.000003544709570522923",
            "extra": "mean: 33.99993018366932 usec\nrounds: 6775"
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
        "date": 1788074485022,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 640.8594872832409,
            "unit": "iter/sec",
            "range": "stddev: 0.00012033926674687825",
            "extra": "mean: 1.5604044565825856 msec\nrounds: 357"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 436.788764732467,
            "unit": "iter/sec",
            "range": "stddev: 0.00003536578827782328",
            "extra": "mean: 2.2894361777196806 msec\nrounds: 377"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1316.9947999899368,
            "unit": "iter/sec",
            "range": "stddev: 0.000020725924954828796",
            "extra": "mean: 759.3044406915207 usec\nrounds: 1273"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 524.8838560862266,
            "unit": "iter/sec",
            "range": "stddev: 0.009293114103210197",
            "extra": "mean: 1.9051833818179438 msec\nrounds: 550"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 1.6551728797071352,
            "unit": "iter/sec",
            "range": "stddev: 0.4249932258907485",
            "extra": "mean: 604.1664966000042 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50356.63143402431,
            "unit": "iter/sec",
            "range": "stddev: 0.000002513992404425161",
            "extra": "mean: 19.85835770826269 usec\nrounds: 6441"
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
        "date": 1788161841631,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 333.9192425207354,
            "unit": "iter/sec",
            "range": "stddev: 0.00020706198706790105",
            "extra": "mean: 2.994736069868459 msec\nrounds: 229"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 228.31065077785857,
            "unit": "iter/sec",
            "range": "stddev: 0.0001569388735209945",
            "extra": "mean: 4.3799971512191025 msec\nrounds: 205"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 772.104084114639,
            "unit": "iter/sec",
            "range": "stddev: 0.000022932726831905955",
            "extra": "mean: 1.295162168642957 msec\nrounds: 759"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2827.7383189183975,
            "unit": "iter/sec",
            "range": "stddev: 0.0002367194231804149",
            "extra": "mean: 353.6395122949345 usec\nrounds: 976"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.405107147506513,
            "unit": "iter/sec",
            "range": "stddev: 0.0020141526982758646",
            "extra": "mean: 69.41982379999843 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 35170.11705381074,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024562749246085375",
            "extra": "mean: 28.43322922326323 usec\nrounds: 5523"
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
        "date": 1788245438416,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 348.5113405192557,
            "unit": "iter/sec",
            "range": "stddev: 0.00013177763632839018",
            "extra": "mean: 2.8693470878453344 msec\nrounds: 296"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 241.1930965855949,
            "unit": "iter/sec",
            "range": "stddev: 0.0002641985129757216",
            "extra": "mean: 4.146055646518551 msec\nrounds: 215"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 730.9734751883036,
            "unit": "iter/sec",
            "range": "stddev: 0.00005276468872020005",
            "extra": "mean: 1.3680386962637643 msec\nrounds: 721"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2019.6410829079434,
            "unit": "iter/sec",
            "range": "stddev: 0.0004248114477371384",
            "extra": "mean: 495.1374818342318 usec\nrounds: 936"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.503028650306613,
            "unit": "iter/sec",
            "range": "stddev: 0.0030346799342055066",
            "extra": "mean: 79.98062133333406 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28452.498890827672,
            "unit": "iter/sec",
            "range": "stddev: 0.000004407181044427505",
            "extra": "mean: 35.14629782912929 usec\nrounds: 5896"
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
        "date": 1788330450429,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 471.20174506828306,
            "unit": "iter/sec",
            "range": "stddev: 0.00004489098873806711",
            "extra": "mean: 2.122233226990888 msec\nrounds: 326"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 312.3703875602432,
            "unit": "iter/sec",
            "range": "stddev: 0.000052106056069257194",
            "extra": "mean: 3.2013277820937547 msec\nrounds: 257"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 952.8444838841767,
            "unit": "iter/sec",
            "range": "stddev: 0.000021835399764517056",
            "extra": "mean: 1.0494892051256868 msec\nrounds: 936"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2221.6554054034036,
            "unit": "iter/sec",
            "range": "stddev: 0.0006087822452222821",
            "extra": "mean: 450.1148096900392 usec\nrounds: 867"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.729603087113908,
            "unit": "iter/sec",
            "range": "stddev: 0.026262943623138805",
            "extra": "mean: 102.77911555553804 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 40118.88188756832,
            "unit": "iter/sec",
            "range": "stddev: 0.000002744215741767693",
            "extra": "mean: 24.92591899251985 usec\nrounds: 6308"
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
        "date": 1788416963372,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 354.77185834164004,
            "unit": "iter/sec",
            "range": "stddev: 0.00003250080383869398",
            "extra": "mean: 2.8187128614835477 msec\nrounds: 296"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 243.76348897142339,
            "unit": "iter/sec",
            "range": "stddev: 0.000042032620025198643",
            "extra": "mean: 4.102337081814705 msec\nrounds: 220"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 728.0913334588266,
            "unit": "iter/sec",
            "range": "stddev: 0.000024070197825061604",
            "extra": "mean: 1.3734540627608633 msec\nrounds: 717"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2278.099343376391,
            "unit": "iter/sec",
            "range": "stddev: 0.0003355019086128382",
            "extra": "mean: 438.9624196624767 usec\nrounds: 946"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.56513651635638,
            "unit": "iter/sec",
            "range": "stddev: 0.002153231782764545",
            "extra": "mean: 73.71838822220728 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28617.683581287198,
            "unit": "iter/sec",
            "range": "stddev: 0.00000388496588234498",
            "extra": "mean: 34.94342919683022 usec\nrounds: 5939"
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
        "date": 1788503697010,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 654.3367728122228,
            "unit": "iter/sec",
            "range": "stddev: 0.00003083720890416429",
            "extra": "mean: 1.5282650181834936 msec\nrounds: 440"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 452.3575843423031,
            "unit": "iter/sec",
            "range": "stddev: 0.000031559420553556566",
            "extra": "mean: 2.21064050789362 msec\nrounds: 380"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1356.9494050165272,
            "unit": "iter/sec",
            "range": "stddev: 0.000024774078033341873",
            "extra": "mean: 736.9471524163574 usec\nrounds: 1345"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 885.9538087985524,
            "unit": "iter/sec",
            "range": "stddev: 0.005094288204358653",
            "extra": "mean: 1.1287270172201262 msec\nrounds: 813"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 3.3135339079026864,
            "unit": "iter/sec",
            "range": "stddev: 0.1812882505828024",
            "extra": "mean: 301.79259600000705 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 55432.897740448236,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020642584295648432",
            "extra": "mean: 18.03982906833176 usec\nrounds: 7073"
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
        "date": 1788589338851,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 352.022447776995,
            "unit": "iter/sec",
            "range": "stddev: 0.00005010567900314352",
            "extra": "mean: 2.84072793174115 msec\nrounds: 293"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 242.64975658522272,
            "unit": "iter/sec",
            "range": "stddev: 0.00005976266236660422",
            "extra": "mean: 4.121166301886576 msec\nrounds: 212"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 716.104102743043,
            "unit": "iter/sec",
            "range": "stddev: 0.000023845944075950658",
            "extra": "mean: 1.396445008720787 msec\nrounds: 688"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2299.96155010831,
            "unit": "iter/sec",
            "range": "stddev: 0.0002965944758978667",
            "extra": "mean: 434.78987722769017 usec\nrounds: 1010"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.35711250205501,
            "unit": "iter/sec",
            "range": "stddev: 0.0015919570495344206",
            "extra": "mean: 74.86648030000111 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27970.243875833978,
            "unit": "iter/sec",
            "range": "stddev: 0.000004001661901731241",
            "extra": "mean: 35.75228033188478 usec\nrounds: 6264"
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
        "date": 1788676524293,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 359.022786436686,
            "unit": "iter/sec",
            "range": "stddev: 0.00007090932227337554",
            "extra": "mean: 2.785338529414904 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 248.12108551888232,
            "unit": "iter/sec",
            "range": "stddev: 0.00004958022049206538",
            "extra": "mean: 4.0302902831041285 msec\nrounds: 219"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 777.4570565097905,
            "unit": "iter/sec",
            "range": "stddev: 0.000020707597279521604",
            "extra": "mean: 1.2862446763159672 msec\nrounds: 760"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2983.749703780324,
            "unit": "iter/sec",
            "range": "stddev: 0.00023509941327217032",
            "extra": "mean: 335.14875551827595 usec\nrounds: 1178"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.49741402788264,
            "unit": "iter/sec",
            "range": "stddev: 0.0007071067045604768",
            "extra": "mean: 64.5268944999998 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 35178.41078797439,
            "unit": "iter/sec",
            "range": "stddev: 0.000002551343230934606",
            "extra": "mean: 28.42652574691766 usec\nrounds: 6292"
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
        "date": 1788763372041,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 329.8227752975484,
            "unit": "iter/sec",
            "range": "stddev: 0.00014062364398060583",
            "extra": "mean: 3.0319313124991254 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 225.9319924879902,
            "unit": "iter/sec",
            "range": "stddev: 0.00013465783711317736",
            "extra": "mean: 4.426110658290931 msec\nrounds: 199"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 755.4115786263545,
            "unit": "iter/sec",
            "range": "stddev: 0.00009208900129785221",
            "extra": "mean: 1.3237816685553148 msec\nrounds: 706"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2062.506078134429,
            "unit": "iter/sec",
            "range": "stddev: 0.00037563625388343364",
            "extra": "mean: 484.84705601668657 usec\nrounds: 964"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.28552366616226,
            "unit": "iter/sec",
            "range": "stddev: 0.004010840708137536",
            "extra": "mean: 81.39661174999624 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28301.324382879033,
            "unit": "iter/sec",
            "range": "stddev: 0.0000044908984682123245",
            "extra": "mean: 35.334035484394256 usec\nrounds: 5129"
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
        "date": 1788849364231,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 337.7594188533641,
            "unit": "iter/sec",
            "range": "stddev: 0.00011532944936187141",
            "extra": "mean: 2.960687235295555 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 232.62279442145405,
            "unit": "iter/sec",
            "range": "stddev: 0.00006055867374703694",
            "extra": "mean: 4.298804863414422 msec\nrounds: 205"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 723.1988148322554,
            "unit": "iter/sec",
            "range": "stddev: 0.00003349158894753176",
            "extra": "mean: 1.3827456288516569 msec\nrounds: 714"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2249.2989641139548,
            "unit": "iter/sec",
            "range": "stddev: 0.00032115910587359576",
            "extra": "mean: 444.5829638275411 usec\nrounds: 857"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.16311647201861,
            "unit": "iter/sec",
            "range": "stddev: 0.0022354099781826775",
            "extra": "mean: 75.96985122221946 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28164.936833374468,
            "unit": "iter/sec",
            "range": "stddev: 0.000004445353752603012",
            "extra": "mean: 35.50513909958551 usec\nrounds: 6197"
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
        "date": 1788936019792,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 347.67556191386086,
            "unit": "iter/sec",
            "range": "stddev: 0.00007397487273400196",
            "extra": "mean: 2.876244722221107 msec\nrounds: 18"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 238.79542796711303,
            "unit": "iter/sec",
            "range": "stddev: 0.00008115242675520423",
            "extra": "mean: 4.187684866972078 msec\nrounds: 218"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 739.5366707613111,
            "unit": "iter/sec",
            "range": "stddev: 0.00010717859818923672",
            "extra": "mean: 1.3521979903586885 msec\nrounds: 726"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2309.448941481832,
            "unit": "iter/sec",
            "range": "stddev: 0.0003292398553039146",
            "extra": "mean: 433.0037274425998 usec\nrounds: 1075"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.323197684049045,
            "unit": "iter/sec",
            "range": "stddev: 0.0017182335052515624",
            "extra": "mean: 75.0570563999986 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29070.85598987746,
            "unit": "iter/sec",
            "range": "stddev: 0.000004005579336270326",
            "extra": "mean: 34.39871190405272 usec\nrounds: 6418"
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
        "date": 1789022405396,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 111.09620282361722,
            "unit": "iter/sec",
            "range": "stddev: 0.00015545118551271142",
            "extra": "mean: 9.001207733334127 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 89.97418018663406,
            "unit": "iter/sec",
            "range": "stddev: 0.0018786752941161843",
            "extra": "mean: 11.114299657142674 msec\nrounds: 70"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 731.7645818059548,
            "unit": "iter/sec",
            "range": "stddev: 0.00015176114265420907",
            "extra": "mean: 1.366559717241377 msec\nrounds: 725"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2348.1133811850555,
            "unit": "iter/sec",
            "range": "stddev: 0.0003168454101240018",
            "extra": "mean: 425.8738134251916 usec\nrounds: 1013"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.299194199433984,
            "unit": "iter/sec",
            "range": "stddev: 0.0031276753680603837",
            "extra": "mean: 81.30613955555077 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28564.36470399649,
            "unit": "iter/sec",
            "range": "stddev: 0.000003575060764095433",
            "extra": "mean: 35.00865537751967 usec\nrounds: 6555"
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
        "date": 1789108891828,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 111.77995579160137,
            "unit": "iter/sec",
            "range": "stddev: 0.00012354358522889474",
            "extra": "mean: 8.9461477499988 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 98.70674340187934,
            "unit": "iter/sec",
            "range": "stddev: 0.00008703251477370179",
            "extra": "mean: 10.131020085715445 msec\nrounds: 70"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 733.1272947865448,
            "unit": "iter/sec",
            "range": "stddev: 0.000018396400016240965",
            "extra": "mean: 1.364019600840475 msec\nrounds: 714"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2465.6453321140957,
            "unit": "iter/sec",
            "range": "stddev: 0.0003037873766673059",
            "extra": "mean: 405.5733348894016 usec\nrounds: 857"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.820541895018968,
            "unit": "iter/sec",
            "range": "stddev: 0.0024302293188004035",
            "extra": "mean: 77.99982311110574 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28382.495393472316,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036040248288950788",
            "extra": "mean: 35.23298378584392 usec\nrounds: 6846"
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
        "date": 1789194560799,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 118.27208644851575,
            "unit": "iter/sec",
            "range": "stddev: 0.00008431446083399426",
            "extra": "mean: 8.455080400017323 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 103.08953370030102,
            "unit": "iter/sec",
            "range": "stddev: 0.0000965251233743743",
            "extra": "mean: 9.700305783777933 msec\nrounds: 74"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 774.3265269434363,
            "unit": "iter/sec",
            "range": "stddev: 0.00006947435585614665",
            "extra": "mean: 1.2914448429752026 msec\nrounds: 847"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3046.749391555767,
            "unit": "iter/sec",
            "range": "stddev: 0.00022394248722254983",
            "extra": "mean: 328.2186591294824 usec\nrounds: 1106"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.281987013547472,
            "unit": "iter/sec",
            "range": "stddev: 0.0010623055301152526",
            "extra": "mean: 70.01826840000831 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 32050.96460063701,
            "unit": "iter/sec",
            "range": "stddev: 0.000001964352550787377",
            "extra": "mean: 31.200309022216608 usec\nrounds: 6307"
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
        "date": 1789282200213,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 102.15411506828961,
            "unit": "iter/sec",
            "range": "stddev: 0.000337682707163973",
            "extra": "mean: 9.78913085715151 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 90.70587077756304,
            "unit": "iter/sec",
            "range": "stddev: 0.00015947872732836863",
            "extra": "mean: 11.024644727266756 msec\nrounds: 66"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 727.4277564978333,
            "unit": "iter/sec",
            "range": "stddev: 0.00003883714853834837",
            "extra": "mean: 1.3747069603371376 msec\nrounds: 706"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2267.7940269749934,
            "unit": "iter/sec",
            "range": "stddev: 0.00038544832366839047",
            "extra": "mean: 440.95715400304596 usec\nrounds: 974"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.510013918640182,
            "unit": "iter/sec",
            "range": "stddev: 0.002635928439584116",
            "extra": "mean: 79.93596222223056 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27872.20179776979,
            "unit": "iter/sec",
            "range": "stddev: 0.0000044022302645401864",
            "extra": "mean: 35.87804104087735 usec\nrounds: 6189"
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
        "date": 1789369280722,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 101.60774614097761,
            "unit": "iter/sec",
            "range": "stddev: 0.0003129265261957029",
            "extra": "mean: 9.84176933333932 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 84.10723594077473,
            "unit": "iter/sec",
            "range": "stddev: 0.00028877061836344773",
            "extra": "mean: 11.889583444451365 msec\nrounds: 63"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 728.0659976158565,
            "unit": "iter/sec",
            "range": "stddev: 0.000029797036784475246",
            "extra": "mean: 1.3735018573517035 msec\nrounds: 687"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2282.633856781883,
            "unit": "iter/sec",
            "range": "stddev: 0.0002854527839564159",
            "extra": "mean: 438.0904090373154 usec\nrounds: 885"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.97538164909385,
            "unit": "iter/sec",
            "range": "stddev: 0.0029353676127952494",
            "extra": "mean: 83.50464555554835 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27121.43598670485,
            "unit": "iter/sec",
            "range": "stddev: 0.000005137142845890108",
            "extra": "mean: 36.871204035442965 usec\nrounds: 5401"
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
        "date": 1789454629260,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 113.51415532866959,
            "unit": "iter/sec",
            "range": "stddev: 0.00012522211885081255",
            "extra": "mean: 8.80947400000109 msec\nrounds: 71"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 99.5766816027043,
            "unit": "iter/sec",
            "range": "stddev: 0.00013386186006941275",
            "extra": "mean: 10.042511799999993 msec\nrounds: 70"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 758.2672454113319,
            "unit": "iter/sec",
            "range": "stddev: 0.000024370122762662654",
            "extra": "mean: 1.3187962503345863 msec\nrounds: 747"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1962.0654452990566,
            "unit": "iter/sec",
            "range": "stddev: 0.00038419251426553624",
            "extra": "mean: 509.6669952553906 usec\nrounds: 843"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.107580029715763,
            "unit": "iter/sec",
            "range": "stddev: 0.0034945350027123794",
            "extra": "mean: 82.5928878888836 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29014.48524133604,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033872681447503876",
            "extra": "mean: 34.46554338918034 usec\nrounds: 6603"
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
        "date": 1789540875305,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 160.332859843833,
            "unit": "iter/sec",
            "range": "stddev: 0.000068741711960173",
            "extra": "mean: 6.2370246559190505 msec\nrounds: 93"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 141.68914988337886,
            "unit": "iter/sec",
            "range": "stddev: 0.00016120723922598499",
            "extra": "mean: 7.057703436170501 msec\nrounds: 94"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1082.0900147259176,
            "unit": "iter/sec",
            "range": "stddev: 0.000017434220694049962",
            "extra": "mean: 924.1375360563602 usec\nrounds: 1054"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2227.2876653142025,
            "unit": "iter/sec",
            "range": "stddev: 0.0005449950742337278",
            "extra": "mean: 448.9765806065874 usec\nrounds: 856"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.487955728451928,
            "unit": "iter/sec",
            "range": "stddev: 0.003141041878977256",
            "extra": "mean: 74.14021962502204 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45462.94371897661,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023391522542396584",
            "extra": "mean: 21.995935990889027 usec\nrounds: 7327"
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
        "date": 1789627216517,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 111.59294850631953,
            "unit": "iter/sec",
            "range": "stddev: 0.0001117148145198885",
            "extra": "mean: 8.961139690142426 msec\nrounds: 71"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 98.17245881225908,
            "unit": "iter/sec",
            "range": "stddev: 0.00007670383878113416",
            "extra": "mean: 10.186156200002674 msec\nrounds: 70"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 727.3332635260336,
            "unit": "iter/sec",
            "range": "stddev: 0.000018707290289287964",
            "extra": "mean: 1.3748855581719268 msec\nrounds: 722"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2563.4039737315484,
            "unit": "iter/sec",
            "range": "stddev: 0.00024174049652978934",
            "extra": "mean: 390.1062845526839 usec\nrounds: 1107"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.969608352773575,
            "unit": "iter/sec",
            "range": "stddev: 0.0011417677681358383",
            "extra": "mean: 77.1033305555559 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28419.6563347681,
            "unit": "iter/sec",
            "range": "stddev: 0.000003488359973762541",
            "extra": "mean: 35.186913881735364 usec\nrounds: 7002"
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
        "date": 1789713482747,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 98.45901747003282,
            "unit": "iter/sec",
            "range": "stddev: 0.00035659188934095544",
            "extra": "mean: 10.156510045454821 msec\nrounds: 66"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 88.62332736521277,
            "unit": "iter/sec",
            "range": "stddev: 0.00017150641430540114",
            "extra": "mean: 11.28371084374935 msec\nrounds: 64"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 699.9581178239861,
            "unit": "iter/sec",
            "range": "stddev: 0.00002939570508637048",
            "extra": "mean: 1.4286569075143773 msec\nrounds: 692"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1736.8788574053426,
            "unit": "iter/sec",
            "range": "stddev: 0.00039773854797402474",
            "extra": "mean: 575.7453927983566 usec\nrounds: 611"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.838326774018864,
            "unit": "iter/sec",
            "range": "stddev: 0.002219828851889173",
            "extra": "mean: 92.26516424999787 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 26918.815182814214,
            "unit": "iter/sec",
            "range": "stddev: 0.000004640350425712058",
            "extra": "mean: 37.14873753576013 usec\nrounds: 5997"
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
        "date": 1789799726784,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 114.0382722126983,
            "unit": "iter/sec",
            "range": "stddev: 0.00009633044973105675",
            "extra": "mean: 8.768985890410999 msec\nrounds: 73"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 100.3371617102794,
            "unit": "iter/sec",
            "range": "stddev: 0.00037061414399902886",
            "extra": "mean: 9.966397125000112 msec\nrounds: 72"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 750.0838312953141,
            "unit": "iter/sec",
            "range": "stddev: 0.000013781831384633245",
            "extra": "mean: 1.3331843165757986 msec\nrounds: 736"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2247.4148624548584,
            "unit": "iter/sec",
            "range": "stddev: 0.00042739487976975536",
            "extra": "mean: 444.95567627763074 usec\nrounds: 763"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.080667870434688,
            "unit": "iter/sec",
            "range": "stddev: 0.002828263120615875",
            "extra": "mean: 82.77688044444334 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28588.347842795145,
            "unit": "iter/sec",
            "range": "stddev: 0.000003914921140722089",
            "extra": "mean: 34.97928615878447 usec\nrounds: 6748"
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
        "date": 1789887442621,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 112.65932806873865,
            "unit": "iter/sec",
            "range": "stddev: 0.00006968800573651017",
            "extra": "mean: 8.876317808232034 msec\nrounds: 73"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 99.62971009910895,
            "unit": "iter/sec",
            "range": "stddev: 0.00009021711977403437",
            "extra": "mean: 10.037166614308392 msec\nrounds: 70"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 733.564236986829,
            "unit": "iter/sec",
            "range": "stddev: 0.000020590313260321204",
            "extra": "mean: 1.3632071324899593 msec\nrounds: 717"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2512.5498721815766,
            "unit": "iter/sec",
            "range": "stddev: 0.0002501959247215488",
            "extra": "mean: 398.00205005750917 usec\nrounds: 999"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.048701860458689,
            "unit": "iter/sec",
            "range": "stddev: 0.0016064296968727279",
            "extra": "mean: 76.63597580003625 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28843.017941494836,
            "unit": "iter/sec",
            "range": "stddev: 0.000004165754760975078",
            "extra": "mean: 34.67043573693986 usec\nrounds: 7555"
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
        "date": 1789974308240,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 109.91183115356166,
            "unit": "iter/sec",
            "range": "stddev: 0.00012787125638614872",
            "extra": "mean: 9.098201617648105 msec\nrounds: 68"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 95.98226221084886,
            "unit": "iter/sec",
            "range": "stddev: 0.00010684881358456126",
            "extra": "mean: 10.418591695653639 msec\nrounds: 69"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 715.3812419182932,
            "unit": "iter/sec",
            "range": "stddev: 0.000018941563713269315",
            "extra": "mean: 1.3978560540929228 msec\nrounds: 684"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2317.020095027897,
            "unit": "iter/sec",
            "range": "stddev: 0.00031672833353839873",
            "extra": "mean: 431.58883349605134 usec\nrounds: 1027"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.031755219041955,
            "unit": "iter/sec",
            "range": "stddev: 0.0027238052103075463",
            "extra": "mean: 83.11339299999707 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28654.24306132764,
            "unit": "iter/sec",
            "range": "stddev: 0.000003842181350448399",
            "extra": "mean: 34.89884544706821 usec\nrounds: 7072"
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
        "date": 1790059719352,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 117.33744969174978,
            "unit": "iter/sec",
            "range": "stddev: 0.00008791058997663237",
            "extra": "mean: 8.52242828378357 msec\nrounds: 74"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 104.21789884077148,
            "unit": "iter/sec",
            "range": "stddev: 0.00009539543635053682",
            "extra": "mean: 9.59528076389107 msec\nrounds: 72"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 777.3858017813931,
            "unit": "iter/sec",
            "range": "stddev: 0.000015919489127154837",
            "extra": "mean: 1.2863625727514993 msec\nrounds: 756"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2934.440090764715,
            "unit": "iter/sec",
            "range": "stddev: 0.00024110098254182064",
            "extra": "mean: 340.7805131708789 usec\nrounds: 1025"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.923871636919102,
            "unit": "iter/sec",
            "range": "stddev: 0.0005604477578696058",
            "extra": "mean: 67.00674090000689 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 35305.749471772426,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021173322369732803",
            "extra": "mean: 28.323998639358095 usec\nrounds: 6618"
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
        "date": 1790145585539,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 166.88493680828194,
            "unit": "iter/sec",
            "range": "stddev: 0.000047800995423519304",
            "extra": "mean: 5.992152552083259 msec\nrounds: 96"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 145.25574955207435,
            "unit": "iter/sec",
            "range": "stddev: 0.0001026646981480054",
            "extra": "mean: 6.884409072162055 msec\nrounds: 97"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1119.8082082896983,
            "unit": "iter/sec",
            "range": "stddev: 0.000010087761475404242",
            "extra": "mean: 893.0100642210122 usec\nrounds: 1090"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 633.0734478356936,
            "unit": "iter/sec",
            "range": "stddev: 0.00562288528117092",
            "extra": "mean: 1.579595548381833 msec\nrounds: 31"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 4.489791415340524,
            "unit": "iter/sec",
            "range": "stddev: 0.11023174155318144",
            "extra": "mean: 222.7274961111208 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46920.90156184026,
            "unit": "iter/sec",
            "range": "stddev: 0.000002132357601078789",
            "extra": "mean: 21.312463458998796 usec\nrounds: 8169"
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
        "date": 1790232389583,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 107.91990815179334,
            "unit": "iter/sec",
            "range": "stddev: 0.0001999967032220358",
            "extra": "mean: 9.266130940303091 msec\nrounds: 67"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 92.43349079823093,
            "unit": "iter/sec",
            "range": "stddev: 0.00020251178138192314",
            "extra": "mean: 10.818589575750813 msec\nrounds: 66"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 732.7298034650619,
            "unit": "iter/sec",
            "range": "stddev: 0.00002351418522955334",
            "extra": "mean: 1.3647595543009492 msec\nrounds: 709"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2256.5106805828805,
            "unit": "iter/sec",
            "range": "stddev: 0.000317638227357412",
            "extra": "mean: 443.16209473543876 usec\nrounds: 950"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.084424674932999,
            "unit": "iter/sec",
            "range": "stddev: 0.001550460510282264",
            "extra": "mean: 82.75114677774633 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28104.537971954414,
            "unit": "iter/sec",
            "range": "stddev: 0.000004437684961635812",
            "extra": "mean: 35.58144243459552 usec\nrounds: 6801"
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
        "date": 1790318142585,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 142.26453955891617,
            "unit": "iter/sec",
            "range": "stddev: 0.00011142706204750588",
            "extra": "mean: 7.02915851764922 msec\nrounds: 85"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 126.2834813834629,
            "unit": "iter/sec",
            "range": "stddev: 0.00010984105764356956",
            "extra": "mean: 7.9186920493859 msec\nrounds: 81"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 993.0864193561667,
            "unit": "iter/sec",
            "range": "stddev: 0.0000592883667682762",
            "extra": "mean: 1.0069617109942108 msec\nrounds: 955"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 581.0214909683299,
            "unit": "iter/sec",
            "range": "stddev: 0.013841157045550851",
            "extra": "mean: 1.7211067327878027 msec\nrounds: 1104"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.850619980217639,
            "unit": "iter/sec",
            "range": "stddev: 0.17403858913672546",
            "extra": "mean: 145.9721897999998 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44396.89208390765,
            "unit": "iter/sec",
            "range": "stddev: 0.00000193011485023931",
            "extra": "mean: 22.52409916689789 usec\nrounds: 7089"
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
        "date": 1790404839480,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 219.85973706083132,
            "unit": "iter/sec",
            "range": "stddev: 0.00009799791159731088",
            "extra": "mean: 4.548354388886209 msec\nrounds: 18"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 189.92120020703385,
            "unit": "iter/sec",
            "range": "stddev: 0.00011607223916290725",
            "extra": "mean: 5.265341620155602 msec\nrounds: 129"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1358.2962396435337,
            "unit": "iter/sec",
            "range": "stddev: 0.000016644547858592607",
            "extra": "mean: 736.2164237916438 usec\nrounds: 1345"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 5297.932571281689,
            "unit": "iter/sec",
            "range": "stddev: 0.0004108359839452521",
            "extra": "mean: 188.7528741722127 usec\nrounds: 1661"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 24.18856746993573,
            "unit": "iter/sec",
            "range": "stddev: 0.008497269670114034",
            "extra": "mean: 41.34184470588894 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 63944.660957786786,
            "unit": "iter/sec",
            "range": "stddev: 8.752280615265345e-7",
            "extra": "mean: 15.638522200628325 usec\nrounds: 8761"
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
        "date": 1790492710382,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 138.6642720270701,
            "unit": "iter/sec",
            "range": "stddev: 0.0001438844945472137",
            "extra": "mean: 7.211663000003199 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 120.3884073568653,
            "unit": "iter/sec",
            "range": "stddev: 0.00014910688448103185",
            "extra": "mean: 8.306447621951815 msec\nrounds: 82"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 917.0596970376619,
            "unit": "iter/sec",
            "range": "stddev: 0.00002547642861504908",
            "extra": "mean: 1.0904415527476092 msec\nrounds: 910"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2455.224981344294,
            "unit": "iter/sec",
            "range": "stddev: 0.0003448833892938488",
            "extra": "mean: 407.29465022487517 usec\nrounds: 892"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.753547441944127,
            "unit": "iter/sec",
            "range": "stddev: 0.002675711448854168",
            "extra": "mean: 78.40955660000759 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 38952.867356034745,
            "unit": "iter/sec",
            "range": "stddev: 0.000004075425471039788",
            "extra": "mean: 25.672051067764993 usec\nrounds: 7441"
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
        "date": 1790580845777,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 149.39329274749292,
            "unit": "iter/sec",
            "range": "stddev: 0.00011442016297731648",
            "extra": "mean: 6.693740941169407 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 131.4271462317681,
            "unit": "iter/sec",
            "range": "stddev: 0.00007691642530946474",
            "extra": "mean: 7.608778160917594 msec\nrounds: 87"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1003.4182925185876,
            "unit": "iter/sec",
            "range": "stddev: 0.000010008583566172424",
            "extra": "mean: 996.5933523994189 usec\nrounds: 979"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2276.559039039248,
            "unit": "iter/sec",
            "range": "stddev: 0.002493708493242659",
            "extra": "mean: 439.25941864526357 usec\nrounds: 1180"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.805333541879435,
            "unit": "iter/sec",
            "range": "stddev: 0.024245667500497503",
            "extra": "mean: 67.54322671430047 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44264.72640806104,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016396646504032699",
            "extra": "mean: 22.591351650552397 usec\nrounds: 7115"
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
        "date": 1790667136143,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 109.5457686170607,
            "unit": "iter/sec",
            "range": "stddev: 0.00019617563234878595",
            "extra": "mean: 9.128604533286005 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 96.49741995074385,
            "unit": "iter/sec",
            "range": "stddev: 0.00013794953705333345",
            "extra": "mean: 10.362971367632834 msec\nrounds: 68"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 730.6465022545265,
            "unit": "iter/sec",
            "range": "stddev: 0.00004750236205211216",
            "extra": "mean: 1.3686509097276731 msec\nrounds: 709"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2652.523288581549,
            "unit": "iter/sec",
            "range": "stddev: 0.0002536419190161778",
            "extra": "mean: 376.99951751781055 usec\nrounds: 1113"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.777703173741617,
            "unit": "iter/sec",
            "range": "stddev: 0.009221731898966417",
            "extra": "mean: 78.26132649997817 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27987.702503444292,
            "unit": "iter/sec",
            "range": "stddev: 0.000003684099533671361",
            "extra": "mean: 35.72997818870396 usec\nrounds: 6327"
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
        "date": 1790752844659,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 89.33474242281149,
            "unit": "iter/sec",
            "range": "stddev: 0.0010080560174579483",
            "extra": "mean: 11.193853285736363 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 73.17421562551155,
            "unit": "iter/sec",
            "range": "stddev: 0.0009573909806151249",
            "extra": "mean: 13.666015979149885 msec\nrounds: 48"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 714.9367722936646,
            "unit": "iter/sec",
            "range": "stddev: 0.00005535493630532277",
            "extra": "mean: 1.398725088362421 msec\nrounds: 679"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2241.03208093674,
            "unit": "iter/sec",
            "range": "stddev: 0.0003614284132855119",
            "extra": "mean: 446.22297400669305 usec\nrounds: 654"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.5304370884783,
            "unit": "iter/sec",
            "range": "stddev: 0.010948521237942547",
            "extra": "mean: 94.96281983338879 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 26874.41033030077,
            "unit": "iter/sec",
            "range": "stddev: 0.000004922071617013315",
            "extra": "mean: 37.21011876016885 usec\nrounds: 3747"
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
        "date": 1790841035457,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 94.99349637988057,
            "unit": "iter/sec",
            "range": "stddev: 0.000559730804152824",
            "extra": "mean: 10.527036461538204 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 83.72804609421179,
            "unit": "iter/sec",
            "range": "stddev: 0.00027454428532712927",
            "extra": "mean: 11.943429312500475 msec\nrounds: 64"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 728.4177925866915,
            "unit": "iter/sec",
            "range": "stddev: 0.000019354798413155114",
            "extra": "mean: 1.3728385140743065 msec\nrounds: 675"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2530.510001518848,
            "unit": "iter/sec",
            "range": "stddev: 0.0002759091888450196",
            "extra": "mean: 395.17725652132805 usec\nrounds: 920"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.998161695987907,
            "unit": "iter/sec",
            "range": "stddev: 0.0013972263512881137",
            "extra": "mean: 76.93395599999855 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27405.576983206884,
            "unit": "iter/sec",
            "range": "stddev: 0.00000428684029734472",
            "extra": "mean: 36.48892342652602 usec\nrounds: 5720"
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
        "date": 1790926387802,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 162.21215548413326,
            "unit": "iter/sec",
            "range": "stddev: 0.00009769848783581013",
            "extra": "mean: 6.164766117652722 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 141.87812835713902,
            "unit": "iter/sec",
            "range": "stddev: 0.00013894081648557237",
            "extra": "mean: 7.0483027340392885 msec\nrounds: 94"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1117.8359605443336,
            "unit": "iter/sec",
            "range": "stddev: 0.000022095236706229498",
            "extra": "mean: 894.5856416294274 usec\nrounds: 1105"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3387.134930317421,
            "unit": "iter/sec",
            "range": "stddev: 0.0002851183037886035",
            "extra": "mean: 295.23476937669153 usec\nrounds: 1058"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.931173105115759,
            "unit": "iter/sec",
            "range": "stddev: 0.0015539140464206555",
            "extra": "mean: 62.770016583328925 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46809.49022910737,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020073597970618247",
            "extra": "mean: 21.363189282889774 usec\nrounds: 7819"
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
        "date": 1791011043344,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 219.80795308321163,
            "unit": "iter/sec",
            "range": "stddev: 0.00009241096680573129",
            "extra": "mean: 4.549425923735503 msec\nrounds: 118"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 181.63639507338553,
            "unit": "iter/sec",
            "range": "stddev: 0.00008493538273340995",
            "extra": "mean: 5.505504552630962 msec\nrounds: 114"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1416.5442830358575,
            "unit": "iter/sec",
            "range": "stddev: 0.00002017438695153031",
            "extra": "mean: 705.943338288625 usec\nrounds: 1345"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4843.689516444799,
            "unit": "iter/sec",
            "range": "stddev: 0.00036882605922190857",
            "extra": "mean: 206.45419088174467 usec\nrounds: 1404"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 26.21889221024839,
            "unit": "iter/sec",
            "range": "stddev: 0.0012369876646474332",
            "extra": "mean: 38.14043674999823 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 62173.8498285334,
            "unit": "iter/sec",
            "range": "stddev: 9.924576960030253e-7",
            "extra": "mean: 16.08393243715577 usec\nrounds: 8259"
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
        "date": 1791098779656,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 109.94788427261152,
            "unit": "iter/sec",
            "range": "stddev: 0.00011846056934949768",
            "extra": "mean: 9.095218217392333 msec\nrounds: 69"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 97.01791456195238,
            "unit": "iter/sec",
            "range": "stddev: 0.00011167127446474555",
            "extra": "mean: 10.307374720587644 msec\nrounds: 68"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 725.7275026580829,
            "unit": "iter/sec",
            "range": "stddev: 0.00003016059174344871",
            "extra": "mean: 1.3779276606403283 msec\nrounds: 719"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2681.932859953234,
            "unit": "iter/sec",
            "range": "stddev: 0.00023492339106007817",
            "extra": "mean: 372.8654117081206 usec\nrounds: 1042"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.553313955491667,
            "unit": "iter/sec",
            "range": "stddev: 0.0010580853408313751",
            "extra": "mean: 73.7826928000004 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28634.006555819185,
            "unit": "iter/sec",
            "range": "stddev: 0.000003986367513103093",
            "extra": "mean: 34.92350950086563 usec\nrounds: 7315"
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
        "date": 1791186061370,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 142.53025891944952,
            "unit": "iter/sec",
            "range": "stddev: 0.00010166301105601124",
            "extra": "mean: 7.016054047619085 msec\nrounds: 84"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 124.07428103264779,
            "unit": "iter/sec",
            "range": "stddev: 0.00012211358397348846",
            "extra": "mean: 8.059688048781592 msec\nrounds: 82"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 946.567021997505,
            "unit": "iter/sec",
            "range": "stddev: 0.000026098731276353857",
            "extra": "mean: 1.0564492283808256 msec\nrounds: 902"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2484.896677112741,
            "unit": "iter/sec",
            "range": "stddev: 0.0007148462303760779",
            "extra": "mean: 402.43121945896087 usec\nrounds: 925"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.900923301448657,
            "unit": "iter/sec",
            "range": "stddev: 0.003621711929543281",
            "extra": "mean: 77.51383188889349 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 39204.08566007945,
            "unit": "iter/sec",
            "range": "stddev: 0.00000319695726241713",
            "extra": "mean: 25.507545531619815 usec\nrounds: 7116"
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
        "date": 1791274009769,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 108.21658546475024,
            "unit": "iter/sec",
            "range": "stddev: 0.00013331968837609133",
            "extra": "mean: 9.240727710132136 msec\nrounds: 69"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 96.88997398860543,
            "unit": "iter/sec",
            "range": "stddev: 0.0001447511997406848",
            "extra": "mean: 10.320985328343708 msec\nrounds: 67"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 719.2313791825334,
            "unit": "iter/sec",
            "range": "stddev: 0.000022383655331037732",
            "extra": "mean: 1.3903731524291718 msec\nrounds: 702"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2512.1635489296655,
            "unit": "iter/sec",
            "range": "stddev: 0.00029401417604050736",
            "extra": "mean: 398.06325524708006 usec\nrounds: 905"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.821277034380659,
            "unit": "iter/sec",
            "range": "stddev: 0.0019014704076021922",
            "extra": "mean: 77.99535079996076 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28071.79959414176,
            "unit": "iter/sec",
            "range": "stddev: 0.0000040815812034656535",
            "extra": "mean: 35.622938837476156 usec\nrounds: 6916"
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
        "date": 1791359095336,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 121.27489661226208,
            "unit": "iter/sec",
            "range": "stddev: 0.00014624109436236636",
            "extra": "mean: 8.24572956097569 msec\nrounds: 82"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 106.37377898193843,
            "unit": "iter/sec",
            "range": "stddev: 0.0001490430118728653",
            "extra": "mean: 9.400812959458678 msec\nrounds: 74"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 772.6221657073982,
            "unit": "iter/sec",
            "range": "stddev: 0.000029117170467184093",
            "extra": "mean: 1.2942936979868018 msec\nrounds: 745"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2921.0490068550384,
            "unit": "iter/sec",
            "range": "stddev: 0.00022023468787148656",
            "extra": "mean: 342.3427671542748 usec\nrounds: 889"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.80528218712401,
            "unit": "iter/sec",
            "range": "stddev: 0.0015941284251525865",
            "extra": "mean: 67.54346099999964 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30840.457370374177,
            "unit": "iter/sec",
            "range": "stddev: 0.000003821267617534113",
            "extra": "mean: 32.42494065475876 usec\nrounds: 7667"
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
        "date": 1791446518020,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 111.44804399286569,
            "unit": "iter/sec",
            "range": "stddev: 0.00010754264695424634",
            "extra": "mean: 8.972790945205055 msec\nrounds: 73"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 96.75823486572999,
            "unit": "iter/sec",
            "range": "stddev: 0.0001483494847968407",
            "extra": "mean: 10.33503764705594 msec\nrounds: 68"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 719.0012979356368,
            "unit": "iter/sec",
            "range": "stddev: 0.00008312791828261455",
            "extra": "mean: 1.390818073445978 msec\nrounds: 708"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2677.9141159838773,
            "unit": "iter/sec",
            "range": "stddev: 0.0002486189232905586",
            "extra": "mean: 373.42497058857157 usec\nrounds: 1088"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.183340196646066,
            "unit": "iter/sec",
            "range": "stddev: 0.0015007201456973972",
            "extra": "mean: 75.85331070000052 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27972.8287417852,
            "unit": "iter/sec",
            "range": "stddev: 0.00000434852665356443",
            "extra": "mean: 35.748976595499684 usec\nrounds: 6879"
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
        "date": 1791532834276,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 139.3260870397119,
            "unit": "iter/sec",
            "range": "stddev: 0.00034600642825394375",
            "extra": "mean: 7.177406767441703 msec\nrounds: 86"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 119.74994996543138,
            "unit": "iter/sec",
            "range": "stddev: 0.0006532036650407421",
            "extra": "mean: 8.350734178082524 msec\nrounds: 73"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 873.9314725068162,
            "unit": "iter/sec",
            "range": "stddev: 0.0001327232003583096",
            "extra": "mean: 1.144254476991845 msec\nrounds: 891"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 47.33531966959885,
            "unit": "iter/sec",
            "range": "stddev: 0.03369820466452614",
            "extra": "mean: 21.12587401923158 msec\nrounds: 52"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.441675416316784,
            "unit": "iter/sec",
            "range": "stddev: 0.019125062518542416",
            "extra": "mean: 80.37502719999736 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 40819.76928193739,
            "unit": "iter/sec",
            "range": "stddev: 0.000002073915146507794",
            "extra": "mean: 24.497933662807267 usec\nrounds: 5261"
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
        "date": 1791618355064,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 138.1942267942684,
            "unit": "iter/sec",
            "range": "stddev: 0.00010729182909403479",
            "extra": "mean: 7.236192301207441 msec\nrounds: 83"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 120.40934267518067,
            "unit": "iter/sec",
            "range": "stddev: 0.00013601802388443985",
            "extra": "mean: 8.305003397432587 msec\nrounds: 78"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 928.4326618874065,
            "unit": "iter/sec",
            "range": "stddev: 0.00006062274070224487",
            "extra": "mean: 1.0770840374864716 msec\nrounds: 907"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2457.207579259313,
            "unit": "iter/sec",
            "range": "stddev: 0.00047636418063223064",
            "extra": "mean: 406.9660245397072 usec\nrounds: 815"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.979711945867008,
            "unit": "iter/sec",
            "range": "stddev: 0.0007147220354117883",
            "extra": "mean: 77.04331222222687 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 39314.073170625925,
            "unit": "iter/sec",
            "range": "stddev: 0.000002902871496914754",
            "extra": "mean: 25.436184026517108 usec\nrounds: 5722"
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
        "date": 1791705050243,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 107.63042730978198,
            "unit": "iter/sec",
            "range": "stddev: 0.0007087679231863915",
            "extra": "mean: 9.291052957745855 msec\nrounds: 71"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 97.0458878834126,
            "unit": "iter/sec",
            "range": "stddev: 0.0001419970414841398",
            "extra": "mean: 10.304403636363897 msec\nrounds: 66"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 725.1684136143131,
            "unit": "iter/sec",
            "range": "stddev: 0.00009482031890897332",
            "extra": "mean: 1.378990012838395 msec\nrounds: 701"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1420.7675905326007,
            "unit": "iter/sec",
            "range": "stddev: 0.0040963408564089615",
            "extra": "mean: 703.8448840356302 usec\nrounds: 664"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.794060644501382,
            "unit": "iter/sec",
            "range": "stddev: 0.0018773806997706088",
            "extra": "mean: 78.16126777777772 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28478.0681625289,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035931803228989816",
            "extra": "mean: 35.114741431646266 usec\nrounds: 6594"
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
        "date": 1791791848680,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 109.32999859686828,
            "unit": "iter/sec",
            "range": "stddev: 0.00017696645275095546",
            "extra": "mean: 9.146620441177292 msec\nrounds: 68"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 97.00117902824513,
            "unit": "iter/sec",
            "range": "stddev: 0.00015013273067545754",
            "extra": "mean: 10.309153043478126 msec\nrounds: 69"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 702.4164019732967,
            "unit": "iter/sec",
            "range": "stddev: 0.00020758439869772013",
            "extra": "mean: 1.4236569607297074 msec\nrounds: 713"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2565.127683127481,
            "unit": "iter/sec",
            "range": "stddev: 0.00028703747366994243",
            "extra": "mean: 389.84414170789734 usec\nrounds: 995"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.250657007326152,
            "unit": "iter/sec",
            "range": "stddev: 0.0015256084133745546",
            "extra": "mean: 75.46795600000138 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28565.853284298097,
            "unit": "iter/sec",
            "range": "stddev: 0.0000038082723639581233",
            "extra": "mean: 35.00683105971401 usec\nrounds: 5351"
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
        "date": 1791879695234,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 113.88507737262753,
            "unit": "iter/sec",
            "range": "stddev: 0.00009411674165883973",
            "extra": "mean: 8.78078167105282 msec\nrounds: 76"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 100.98353755559528,
            "unit": "iter/sec",
            "range": "stddev: 0.00015628418151416876",
            "extra": "mean: 9.902604169015786 msec\nrounds: 71"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 850.6391992732741,
            "unit": "iter/sec",
            "range": "stddev: 0.000030043883260048807",
            "extra": "mean: 1.1755865481561738 msec\nrounds: 841"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2927.185283584324,
            "unit": "iter/sec",
            "range": "stddev: 0.00019348788783842317",
            "extra": "mean: 341.6251118806886 usec\nrounds: 1010"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.494075167754431,
            "unit": "iter/sec",
            "range": "stddev: 0.00332651889812343",
            "extra": "mean: 68.99370870000325 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 33861.46118784515,
            "unit": "iter/sec",
            "range": "stddev: 0.000001964780709045284",
            "extra": "mean: 29.532098288745978 usec\nrounds: 7071"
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
        "date": 1791960102307,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 145.92061009462202,
            "unit": "iter/sec",
            "range": "stddev: 0.00010915831435484276",
            "extra": "mean: 6.853041522726306 msec\nrounds: 88"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 123.71751007492817,
            "unit": "iter/sec",
            "range": "stddev: 0.00016672328175970825",
            "extra": "mean: 8.082930212500727 msec\nrounds: 80"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 995.9397880047653,
            "unit": "iter/sec",
            "range": "stddev: 0.00001116122690713026",
            "extra": "mean: 1.0040767645234545 msec\nrounds: 964"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3083.867382102948,
            "unit": "iter/sec",
            "range": "stddev: 0.0012082802079483623",
            "extra": "mean: 324.26815945570297 usec\nrounds: 1248"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.703481716612313,
            "unit": "iter/sec",
            "range": "stddev: 0.022552673041510596",
            "extra": "mean: 85.44465862501127 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44217.05979950087,
            "unit": "iter/sec",
            "range": "stddev: 0.000001561136022682421",
            "extra": "mean: 22.615705443429057 usec\nrounds: 7238"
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
        "date": 1792045459088,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 96.14499096284248,
            "unit": "iter/sec",
            "range": "stddev: 0.000902548855594222",
            "extra": "mean: 10.400957865672625 msec\nrounds: 67"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 86.966718751976,
            "unit": "iter/sec",
            "range": "stddev: 0.0002459054737087735",
            "extra": "mean: 11.498651603171801 msec\nrounds: 63"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 733.0423992777958,
            "unit": "iter/sec",
            "range": "stddev: 0.00003396748829738666",
            "extra": "mean: 1.3641775714272664 msec\nrounds: 714"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2436.5228197751803,
            "unit": "iter/sec",
            "range": "stddev: 0.00028063397762368705",
            "extra": "mean: 410.4209457362155 usec\nrounds: 1032"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.595963749371622,
            "unit": "iter/sec",
            "range": "stddev: 0.0031253453493395172",
            "extra": "mean: 79.39051111113965 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27396.493398667433,
            "unit": "iter/sec",
            "range": "stddev: 0.000004470357226522541",
            "extra": "mean: 36.50102169822362 usec\nrounds: 6360"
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
        "date": 1792131649789,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 211.12082032293492,
            "unit": "iter/sec",
            "range": "stddev: 0.00011830462228251538",
            "extra": "mean: 4.736624263160681 msec\nrounds: 114"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 181.69889915041966,
            "unit": "iter/sec",
            "range": "stddev: 0.00009710312838801372",
            "extra": "mean: 5.503610669496399 msec\nrounds: 118"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1320.0099290209864,
            "unit": "iter/sec",
            "range": "stddev: 0.0000553964430771449",
            "extra": "mean: 757.5700591446848 usec\nrounds: 1285"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4845.493129679175,
            "unit": "iter/sec",
            "range": "stddev: 0.00040152063806586587",
            "extra": "mean: 206.3773434895389 usec\nrounds: 1083"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 24.277908576104014,
            "unit": "iter/sec",
            "range": "stddev: 0.0014698272518417663",
            "extra": "mean: 41.18970943750355 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 60444.98080148588,
            "unit": "iter/sec",
            "range": "stddev: 9.911893762328724e-7",
            "extra": "mean: 16.543970843240263 usec\nrounds: 6654"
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
        "date": 1792217142043,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 121.46015923599664,
            "unit": "iter/sec",
            "range": "stddev: 0.00005370117410408255",
            "extra": "mean: 8.233152387500198 msec\nrounds: 80"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 106.21815075304406,
            "unit": "iter/sec",
            "range": "stddev: 0.00006832541893452579",
            "extra": "mean: 9.414586799999825 msec\nrounds: 75"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 855.3283330913465,
            "unit": "iter/sec",
            "range": "stddev: 0.000019109702613732362",
            "extra": "mean: 1.1691416749703334 msec\nrounds: 843"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3273.5347741975784,
            "unit": "iter/sec",
            "range": "stddev: 0.00014217913212717724",
            "extra": "mean: 305.4801824260822 usec\nrounds: 1047"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.827901811116796,
            "unit": "iter/sec",
            "range": "stddev: 0.0016580124837920688",
            "extra": "mean: 67.44042500000091 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 33437.39130160243,
            "unit": "iter/sec",
            "range": "stddev: 0.000002068796792715414",
            "extra": "mean: 29.906639276374314 usec\nrounds: 7022"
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
        "date": 1792305279829,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 121.15988514715015,
            "unit": "iter/sec",
            "range": "stddev: 0.00006239145249454758",
            "extra": "mean: 8.253556849987831 msec\nrounds: 80"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 106.3694621133225,
            "unit": "iter/sec",
            "range": "stddev: 0.00007964760978289564",
            "extra": "mean: 9.401194479432764 msec\nrounds: 73"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 860.1169505459143,
            "unit": "iter/sec",
            "range": "stddev: 0.000015785315777660865",
            "extra": "mean: 1.1626325924228122 msec\nrounds: 844"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3374.1883731583307,
            "unit": "iter/sec",
            "range": "stddev: 0.00014541198099796745",
            "extra": "mean: 296.3675673696822 usec\nrounds: 1091"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.006483851490872,
            "unit": "iter/sec",
            "range": "stddev: 0.001097846250352098",
            "extra": "mean: 66.63786199994153 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 33775.47926106411,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020527135969250947",
            "extra": "mean: 29.607277879629844 usec\nrounds: 7129"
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
        "date": 1792392242889,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 194.42397109365086,
            "unit": "iter/sec",
            "range": "stddev: 0.00008042300876467723",
            "extra": "mean: 5.14339869911574 msec\nrounds: 113"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 170.09057140357203,
            "unit": "iter/sec",
            "range": "stddev: 0.00006955459346765305",
            "extra": "mean: 5.879220651374678 msec\nrounds: 109"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1286.9910070334622,
            "unit": "iter/sec",
            "range": "stddev: 0.000019597142356758084",
            "extra": "mean: 777.0062063642685 usec\nrounds: 1226"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4734.632208667623,
            "unit": "iter/sec",
            "range": "stddev: 0.000457760205365301",
            "extra": "mean: 211.20964753488443 usec\nrounds: 1237"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 24.81322984965253,
            "unit": "iter/sec",
            "range": "stddev: 0.0007955444564886545",
            "extra": "mean: 40.30108156250378 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 59508.124935295746,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012824188535174288",
            "extra": "mean: 16.804427985041 usec\nrounds: 6582"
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
        "date": 1792477911727,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 143.11399254616626,
            "unit": "iter/sec",
            "range": "stddev: 0.0000921397686763764",
            "extra": "mean: 6.987436952940965 msec\nrounds: 85"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 126.43190265420095,
            "unit": "iter/sec",
            "range": "stddev: 0.00009564756093122413",
            "extra": "mean: 7.909396117648104 msec\nrounds: 85"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 939.828902613099,
            "unit": "iter/sec",
            "range": "stddev: 0.00003295776581569803",
            "extra": "mean: 1.0640234591845403 msec\nrounds: 882"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2283.6401599686114,
            "unit": "iter/sec",
            "range": "stddev: 0.0003876177521098572",
            "extra": "mean: 437.8973612084949 usec\nrounds: 861"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.359194971384122,
            "unit": "iter/sec",
            "range": "stddev: 0.0012294489781787279",
            "extra": "mean: 74.85480990000042 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 40266.97343684945,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027405774559449992",
            "extra": "mean: 24.83424788724925 usec\nrounds: 7100"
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
        "date": 1792564405322,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 224.20566295783664,
            "unit": "iter/sec",
            "range": "stddev: 0.00004289901159613463",
            "extra": "mean: 4.460190642856584 msec\nrounds: 126"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 194.82927369504534,
            "unit": "iter/sec",
            "range": "stddev: 0.00004051868482176232",
            "extra": "mean: 5.1326989062497885 msec\nrounds: 128"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1387.6902451962155,
            "unit": "iter/sec",
            "range": "stddev: 0.00010830038561253301",
            "extra": "mean: 720.6219136163221 usec\nrounds: 1366"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 5044.421507736555,
            "unit": "iter/sec",
            "range": "stddev: 0.00044503447794285843",
            "extra": "mean: 198.23878683934615 usec\nrounds: 1778"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 24.39816458979981,
            "unit": "iter/sec",
            "range": "stddev: 0.005734553485303276",
            "extra": "mean: 40.98668964705944 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 62050.48938458071,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011989940915674436",
            "extra": "mean: 16.11590835008782 usec\nrounds: 7976"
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
        "date": 1792651109538,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 147.53389363424975,
            "unit": "iter/sec",
            "range": "stddev: 0.000139669940257301",
            "extra": "mean: 6.778103494503392 msec\nrounds: 91"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 129.59908406237562,
            "unit": "iter/sec",
            "range": "stddev: 0.00012297708778232676",
            "extra": "mean: 7.716103915662731 msec\nrounds: 83"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1004.5445410719825,
            "unit": "iter/sec",
            "range": "stddev: 0.000014314271965405541",
            "extra": "mean: 995.4760183484418 usec\nrounds: 981"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2038.337138173948,
            "unit": "iter/sec",
            "range": "stddev: 0.0024065711439181406",
            "extra": "mean: 490.5959771188067 usec\nrounds: 1180"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.026076165000738,
            "unit": "iter/sec",
            "range": "stddev: 0.022155711156034413",
            "extra": "mean: 83.1526414999999 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44584.656957585205,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023461431436576463",
            "extra": "mean: 22.42924064552816 usec\nrounds: 7189"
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
        "date": 1792737125352,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 151.07951754127268,
            "unit": "iter/sec",
            "range": "stddev: 0.00007435340014748776",
            "extra": "mean: 6.619030933341541 msec\nrounds: 90"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 131.82081662457568,
            "unit": "iter/sec",
            "range": "stddev: 0.00008001936972671857",
            "extra": "mean: 7.58605526506477 msec\nrounds: 83"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 996.8253442093763,
            "unit": "iter/sec",
            "range": "stddev: 0.000025813712163193524",
            "extra": "mean: 1.003184766327487 msec\nrounds: 980"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 566.9133648084097,
            "unit": "iter/sec",
            "range": "stddev: 0.013141306994062064",
            "extra": "mean: 1.7639379525616816 msec\nrounds: 1054"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 1.8393145430318072,
            "unit": "iter/sec",
            "range": "stddev: 0.43608067367270553",
            "extra": "mean: 543.6807988000055 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45270.21539308951,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017884238216689883",
            "extra": "mean: 22.089579016066487 usec\nrounds: 7549"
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
        "date": 1792823197720,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 105.13627437040282,
            "unit": "iter/sec",
            "range": "stddev: 0.0009075298084823525",
            "extra": "mean: 9.511465057977293 msec\nrounds: 69"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 93.5202866209965,
            "unit": "iter/sec",
            "range": "stddev: 0.0002805350522374699",
            "extra": "mean: 10.69286714285462 msec\nrounds: 56"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 721.6517457888959,
            "unit": "iter/sec",
            "range": "stddev: 0.000024432537899334082",
            "extra": "mean: 1.3857099436610092 msec\nrounds: 710"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2266.232860882226,
            "unit": "iter/sec",
            "range": "stddev: 0.0003844878072763567",
            "extra": "mean: 441.26092126768833 usec\nrounds: 978"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.472486474371108,
            "unit": "iter/sec",
            "range": "stddev: 0.0023908496762767087",
            "extra": "mean: 80.17647499997969 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28223.717281949186,
            "unit": "iter/sec",
            "range": "stddev: 0.000004037968912412013",
            "extra": "mean: 35.43119391433112 usec\nrounds: 6967"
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
        "date": 1792910722822,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 143.9606720888985,
            "unit": "iter/sec",
            "range": "stddev: 0.00007268126469100012",
            "extra": "mean: 6.9463415632186045 msec\nrounds: 87"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 126.94616909548901,
            "unit": "iter/sec",
            "range": "stddev: 0.00006151584467878395",
            "extra": "mean: 7.877354686046487 msec\nrounds: 86"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 941.4568259228945,
            "unit": "iter/sec",
            "range": "stddev: 0.000016216371275432458",
            "extra": "mean: 1.0621835993591278 msec\nrounds: 936"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2625.9809038990697,
            "unit": "iter/sec",
            "range": "stddev: 0.0009320120261415717",
            "extra": "mean: 380.8100807264801 usec\nrounds: 991"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 2.150951790230567,
            "unit": "iter/sec",
            "range": "stddev: 0.1702697917340724",
            "extra": "mean: 464.9104663999964 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 40448.691804181355,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025353403424041945",
            "extra": "mean: 24.72267842038406 usec\nrounds: 7799"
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
        "date": 1792997676051,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 112.77884126531667,
            "unit": "iter/sec",
            "range": "stddev: 0.0001161839676569623",
            "extra": "mean: 8.866911459459498 msec\nrounds: 74"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 96.57932590287241,
            "unit": "iter/sec",
            "range": "stddev: 0.0001698976767599513",
            "extra": "mean: 10.35418285074465 msec\nrounds: 67"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 760.4120504852634,
            "unit": "iter/sec",
            "range": "stddev: 0.000019183500172062617",
            "extra": "mean: 1.315076476447002 msec\nrounds: 743"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2629.262801566782,
            "unit": "iter/sec",
            "range": "stddev: 0.0002234126873293907",
            "extra": "mean: 380.33474607562937 usec\nrounds: 1083"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.890384455355557,
            "unit": "iter/sec",
            "range": "stddev: 0.0020881224858543255",
            "extra": "mean: 77.57720519999936 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28661.899572856008,
            "unit": "iter/sec",
            "range": "stddev: 0.0000044670905671772604",
            "extra": "mean: 34.88952284750313 usec\nrounds: 6434"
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
        "date": 1793172109126,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 152.96189214667876,
            "unit": "iter/sec",
            "range": "stddev: 0.00029676229195011356",
            "extra": "mean: 6.537576032604751 msec\nrounds: 92"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 132.14997259697134,
            "unit": "iter/sec",
            "range": "stddev: 0.00031033402070922253",
            "extra": "mean: 7.567160101120735 msec\nrounds: 89"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1013.554888570127,
            "unit": "iter/sec",
            "range": "stddev: 0.0000712902642670877",
            "extra": "mean: 986.626389233592 usec\nrounds: 966"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3053.9048831214477,
            "unit": "iter/sec",
            "range": "stddev: 0.0006685417119688593",
            "extra": "mean: 327.44962213030135 usec\nrounds: 958"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.336184861753265,
            "unit": "iter/sec",
            "range": "stddev: 0.0025131056427842476",
            "extra": "mean: 69.75356481819972 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 43137.452024899605,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028975260360296574",
            "extra": "mean: 23.181712249086583 usec\nrounds: 7225"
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
        "date": 1793259673112,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 166.23157127709786,
            "unit": "iter/sec",
            "range": "stddev: 0.00009716742172824537",
            "extra": "mean: 6.015704431579132 msec\nrounds: 95"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 146.17187036562385,
            "unit": "iter/sec",
            "range": "stddev: 0.00009361997023856687",
            "extra": "mean: 6.841261574464852 msec\nrounds: 94"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1107.4197918822542,
            "unit": "iter/sec",
            "range": "stddev: 0.00004606724225289795",
            "extra": "mean: 902.9999349210876 usec\nrounds: 1091"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3360.0441070001402,
            "unit": "iter/sec",
            "range": "stddev: 0.00044151427008818825",
            "extra": "mean: 297.61514080028064 usec\nrounds: 1250"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.458839197490269,
            "unit": "iter/sec",
            "range": "stddev: 0.0063424829712192595",
            "extra": "mean: 64.68791008333596 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46587.90133648591,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022168218861072815",
            "extra": "mean: 21.464800330399026 usec\nrounds: 8474"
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
        "date": 1793346290951,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 108.29185354406428,
            "unit": "iter/sec",
            "range": "stddev: 0.00013534161311439772",
            "extra": "mean: 9.234304957141553 msec\nrounds: 70"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 94.46271253045118,
            "unit": "iter/sec",
            "range": "stddev: 0.0001533636058183663",
            "extra": "mean: 10.586187641791867 msec\nrounds: 67"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 735.8550447229745,
            "unit": "iter/sec",
            "range": "stddev: 0.00002146283203888587",
            "extra": "mean: 1.3589633001380963 msec\nrounds: 723"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2608.628839472272,
            "unit": "iter/sec",
            "range": "stddev: 0.0002734235839612459",
            "extra": "mean: 383.343151340112 usec\nrounds: 1044"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.966755285314433,
            "unit": "iter/sec",
            "range": "stddev: 0.0017617123131825104",
            "extra": "mean: 77.1202955555547 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28703.687166782678,
            "unit": "iter/sec",
            "range": "stddev: 0.0000039658788979357686",
            "extra": "mean: 34.8387297488822 usec\nrounds: 7086"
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
        "date": 1793368510028,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 148.76088489049704,
            "unit": "iter/sec",
            "range": "stddev: 0.0001365958347570228",
            "extra": "mean: 6.722197173915041 msec\nrounds: 92"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 130.78514889758836,
            "unit": "iter/sec",
            "range": "stddev: 0.00016819228077416572",
            "extra": "mean: 7.646128084336643 msec\nrounds: 83"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 986.7378979264697,
            "unit": "iter/sec",
            "range": "stddev: 0.00010606015061542169",
            "extra": "mean: 1.0134403493586281 msec\nrounds: 624"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1563.7794368565442,
            "unit": "iter/sec",
            "range": "stddev: 0.0007030462238840082",
            "extra": "mean: 639.4763714313609 usec\nrounds: 35"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.828164486840942,
            "unit": "iter/sec",
            "range": "stddev: 0.009454447534060583",
            "extra": "mean: 63.17851958332692 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45121.342817912526,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017354824886509155",
            "extra": "mean: 22.162460989592145 usec\nrounds: 7857"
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
        "date": 1793431673286,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 111.58445218014622,
            "unit": "iter/sec",
            "range": "stddev: 0.00006896196179972796",
            "extra": "mean: 8.961822014285303 msec\nrounds: 70"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 98.26749564067518,
            "unit": "iter/sec",
            "range": "stddev: 0.00009235320962149334",
            "extra": "mean: 10.176304926469266 msec\nrounds: 68"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 728.4351271590793,
            "unit": "iter/sec",
            "range": "stddev: 0.000040983115562090933",
            "extra": "mean: 1.3728058446330458 msec\nrounds: 708"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2512.352881103081,
            "unit": "iter/sec",
            "range": "stddev: 0.0002577775437694624",
            "extra": "mean: 398.0332570004804 usec\nrounds: 1214"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.956123643892985,
            "unit": "iter/sec",
            "range": "stddev: 0.0015219026695022203",
            "extra": "mean: 77.18357955555335 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28018.769531864873,
            "unit": "iter/sec",
            "range": "stddev: 0.000004049332317157394",
            "extra": "mean: 35.69036102255423 usec\nrounds: 6886"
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
        "date": 1793520056152,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 148.21155634554853,
            "unit": "iter/sec",
            "range": "stddev: 0.00008306900812266545",
            "extra": "mean: 6.747112199999744 msec\nrounds: 90"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 130.44614862740025,
            "unit": "iter/sec",
            "range": "stddev: 0.00015439011511861214",
            "extra": "mean: 7.665998655555168 msec\nrounds: 90"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1002.1767050975174,
            "unit": "iter/sec",
            "range": "stddev: 0.000008906729396174677",
            "extra": "mean: 997.8280226566375 usec\nrounds: 971"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3070.3158883834144,
            "unit": "iter/sec",
            "range": "stddev: 0.0009293161617786813",
            "extra": "mean: 325.6993861066592 usec\nrounds: 1238"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.130465244131713,
            "unit": "iter/sec",
            "range": "stddev: 0.009172261145349294",
            "extra": "mean: 61.994492090908636 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45367.4218648455,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014790214448018128",
            "extra": "mean: 22.042248796484603 usec\nrounds: 7685"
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
        "date": 1793606748203,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 150.1433936973359,
            "unit": "iter/sec",
            "range": "stddev: 0.00025385251965616846",
            "extra": "mean: 6.660299700004342 msec\nrounds: 90"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 124.12171562177589,
            "unit": "iter/sec",
            "range": "stddev: 0.0011898371895318286",
            "extra": "mean: 8.056607943183797 msec\nrounds: 88"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1010.7608057338844,
            "unit": "iter/sec",
            "range": "stddev: 0.000014908511655394255",
            "extra": "mean: 989.3537564250216 usec\nrounds: 973"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1680.774632906053,
            "unit": "iter/sec",
            "range": "stddev: 0.006419634954432065",
            "extra": "mean: 594.9637627925189 usec\nrounds: 1290"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 4.595491083271512,
            "unit": "iter/sec",
            "range": "stddev: 0.13911851570268796",
            "extra": "mean: 217.60460022220389 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44630.057070965624,
            "unit": "iter/sec",
            "range": "stddev: 0.00000191549019250303",
            "extra": "mean: 22.406424406088345 usec\nrounds: 7924"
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
        "date": 1793694554168,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 102.51218640372599,
            "unit": "iter/sec",
            "range": "stddev: 0.00042839444017239557",
            "extra": "mean: 9.754937779413641 msec\nrounds: 68"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 92.96077503618658,
            "unit": "iter/sec",
            "range": "stddev: 0.00023086925872981885",
            "extra": "mean: 10.757225287877954 msec\nrounds: 66"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 729.8224473655503,
            "unit": "iter/sec",
            "range": "stddev: 0.00002009581977304315",
            "extra": "mean: 1.3701962766556623 msec\nrounds: 694"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2602.2818256087235,
            "unit": "iter/sec",
            "range": "stddev: 0.00011070867290950952",
            "extra": "mean: 384.2781324294423 usec\nrounds: 959"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.089336735047807,
            "unit": "iter/sec",
            "range": "stddev: 0.001055183344427175",
            "extra": "mean: 76.39806509999971 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28700.51577221571,
            "unit": "iter/sec",
            "range": "stddev: 0.000004120863773388131",
            "extra": "mean: 34.84257941343606 usec\nrounds: 6995"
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
        "date": 1793779070627,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 119.69582017224867,
            "unit": "iter/sec",
            "range": "stddev: 0.00006321365424918663",
            "extra": "mean: 8.354510613327571 msec\nrounds: 75"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 105.08793289652183,
            "unit": "iter/sec",
            "range": "stddev: 0.00021065504466205213",
            "extra": "mean: 9.51584042465353 msec\nrounds: 73"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 729.7828460608677,
            "unit": "iter/sec",
            "range": "stddev: 0.00008155599623078416",
            "extra": "mean: 1.3702706296779614 msec\nrounds: 721"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2683.2484166863965,
            "unit": "iter/sec",
            "range": "stddev: 0.00019287387897525698",
            "extra": "mean: 372.68260135038946 usec\nrounds: 1036"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.448811698439778,
            "unit": "iter/sec",
            "range": "stddev: 0.0019155984701823188",
            "extra": "mean: 74.35601169997881 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27453.92573479344,
            "unit": "iter/sec",
            "range": "stddev: 0.00000707817731424374",
            "extra": "mean: 36.42466325800032 usec\nrounds: 7335"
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
        "date": 1793866975036,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 118.1553552723708,
            "unit": "iter/sec",
            "range": "stddev: 0.0001672186632854246",
            "extra": "mean: 8.463433567567106 msec\nrounds: 74"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 96.26869312972772,
            "unit": "iter/sec",
            "range": "stddev: 0.000265739046603762",
            "extra": "mean: 10.38759297015117 msec\nrounds: 67"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 760.3947747242253,
            "unit": "iter/sec",
            "range": "stddev: 0.00003395805537201471",
            "extra": "mean: 1.3151063542785035 msec\nrounds: 748"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2419.575954654046,
            "unit": "iter/sec",
            "range": "stddev: 0.00039126047080605646",
            "extra": "mean: 413.2955603549058 usec\nrounds: 787"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.55088206030304,
            "unit": "iter/sec",
            "range": "stddev: 0.0025841055876361665",
            "extra": "mean: 79.67567499999717 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28619.2961346546,
            "unit": "iter/sec",
            "range": "stddev: 0.000004078106057599005",
            "extra": "mean: 34.94146031037841 usec\nrounds: 6765"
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
        "date": 1793953512720,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 227.79547481333714,
            "unit": "iter/sec",
            "range": "stddev: 0.00006991169328900837",
            "extra": "mean: 4.389902832000644 msec\nrounds: 125"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 200.9895542405674,
            "unit": "iter/sec",
            "range": "stddev: 0.00009296171295543828",
            "extra": "mean: 4.975382943548823 msec\nrounds: 124"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1285.4936858157319,
            "unit": "iter/sec",
            "range": "stddev: 0.0001300561887998135",
            "extra": "mean: 777.9112499999819 usec\nrounds: 1276"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 5279.114264840576,
            "unit": "iter/sec",
            "range": "stddev: 0.0005464607660116416",
            "extra": "mean: 189.42571610167622 usec\nrounds: 1180"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 24.25158363278883,
            "unit": "iter/sec",
            "range": "stddev: 0.006372374405954638",
            "extra": "mean: 41.23442061111307 msec\nrounds: 18"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 61236.39066746374,
            "unit": "iter/sec",
            "range": "stddev: 9.968141721410997e-7",
            "extra": "mean: 16.33015906228651 usec\nrounds: 7890"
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
        "date": 1794037502437,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 162.26730468864176,
            "unit": "iter/sec",
            "range": "stddev: 0.000046802553379621386",
            "extra": "mean: 6.162670920792075 msec\nrounds: 101"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 140.55315496029132,
            "unit": "iter/sec",
            "range": "stddev: 0.00007371887846190699",
            "extra": "mean: 7.11474602105173 msec\nrounds: 95"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1068.541461996769,
            "unit": "iter/sec",
            "range": "stddev: 0.00001282658390268433",
            "extra": "mean: 935.8551217388548 usec\nrounds: 1035"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2061.758621280074,
            "unit": "iter/sec",
            "range": "stddev: 0.004241790432369206",
            "extra": "mean: 485.0228293839436 usec\nrounds: 1055"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.15712228463691,
            "unit": "iter/sec",
            "range": "stddev: 0.022581609179755272",
            "extra": "mean: 65.97558436363536 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44696.11091547994,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017029760568045788",
            "extra": "mean: 22.373311223676563 usec\nrounds: 6905"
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
        "date": 1794124406016,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 221.05928698894226,
            "unit": "iter/sec",
            "range": "stddev: 0.00007070564922867201",
            "extra": "mean: 4.523673325925555 msec\nrounds: 135"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 197.63282856988434,
            "unit": "iter/sec",
            "range": "stddev: 0.0001425772123979425",
            "extra": "mean: 5.05988811290222 msec\nrounds: 124"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1414.3994279045462,
            "unit": "iter/sec",
            "range": "stddev: 0.000017199448745612147",
            "extra": "mean: 707.0138606330709 usec\nrounds: 1392"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 5637.196259581593,
            "unit": "iter/sec",
            "range": "stddev: 0.00005010967401274576",
            "extra": "mean: 177.393149706344 usec\nrounds: 1022"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 22.17280954130888,
            "unit": "iter/sec",
            "range": "stddev: 0.017670202021606764",
            "extra": "mean: 45.100283666666506 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 61502.40013741572,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015950443480520361",
            "extra": "mean: 16.259528047128 usec\nrounds: 7630"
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
        "date": 1794213362162,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 119.67544715572748,
            "unit": "iter/sec",
            "range": "stddev: 0.00011048838683439933",
            "extra": "mean: 8.355932848103352 msec\nrounds: 79"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 102.86762279221536,
            "unit": "iter/sec",
            "range": "stddev: 0.0006424165868662877",
            "extra": "mean: 9.721231742857738 msec\nrounds: 70"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 779.9550966957129,
            "unit": "iter/sec",
            "range": "stddev: 0.00002483153176220157",
            "extra": "mean: 1.2821250918629923 msec\nrounds: 762"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3004.14959825014,
            "unit": "iter/sec",
            "range": "stddev: 0.00009843781523551703",
            "extra": "mean: 332.8729037270584 usec\nrounds: 966"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.925940710941804,
            "unit": "iter/sec",
            "range": "stddev: 0.0014191257721029458",
            "extra": "mean: 71.8084344000033 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29557.028281165312,
            "unit": "iter/sec",
            "range": "stddev: 0.000004251660897339664",
            "extra": "mean: 33.832900604464086 usec\nrounds: 6620"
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
        "date": 1794300612675,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 121.52590641663417,
            "unit": "iter/sec",
            "range": "stddev: 0.00007463059363016107",
            "extra": "mean: 8.228698139239903 msec\nrounds: 79"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 107.24180430424241,
            "unit": "iter/sec",
            "range": "stddev: 0.00011750017133964679",
            "extra": "mean: 9.324721888891615 msec\nrounds: 72"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 815.6138681304112,
            "unit": "iter/sec",
            "range": "stddev: 0.000017007082136604164",
            "extra": "mean: 1.2260703735852938 msec\nrounds: 795"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3422.889147124748,
            "unit": "iter/sec",
            "range": "stddev: 0.00009627647314750354",
            "extra": "mean: 292.15085765777934 usec\nrounds: 1110"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.451964359695136,
            "unit": "iter/sec",
            "range": "stddev: 0.0015226134610060984",
            "extra": "mean: 64.71669081818473 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 34658.942754279255,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026786407540309136",
            "extra": "mean: 28.852582350525754 usec\nrounds: 6357"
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
        "date": 1794384844342,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 161.25515409483376,
            "unit": "iter/sec",
            "range": "stddev: 0.000046265336648021896",
            "extra": "mean: 6.201352171428284 msec\nrounds: 105"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 141.89543894485396,
            "unit": "iter/sec",
            "range": "stddev: 0.00006105593915709133",
            "extra": "mean: 7.047442873682772 msec\nrounds: 95"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1029.3733476740795,
            "unit": "iter/sec",
            "range": "stddev: 0.000011907305614264284",
            "extra": "mean: 971.4648259152522 usec\nrounds: 1011"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3637.865758226361,
            "unit": "iter/sec",
            "range": "stddev: 0.00018561113994132016",
            "extra": "mean: 274.88644894020206 usec\nrounds: 1038"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.281021478628286,
            "unit": "iter/sec",
            "range": "stddev: 0.06798955554050415",
            "extra": "mean: 107.74676066667155 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45040.21431511434,
            "unit": "iter/sec",
            "range": "stddev: 0.000001717762764800468",
            "extra": "mean: 22.2023810322862 usec\nrounds: 7191"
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
        "date": 1794473279486,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 230.3681179578524,
            "unit": "iter/sec",
            "range": "stddev: 0.0001135489382374078",
            "extra": "mean: 4.3408784551643445 msec\nrounds: 145"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 202.69371075575842,
            "unit": "iter/sec",
            "range": "stddev: 0.000139585917499102",
            "extra": "mean: 4.933552187048263 msec\nrounds: 139"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1428.734490595769,
            "unit": "iter/sec",
            "range": "stddev: 0.00003423183412318506",
            "extra": "mean: 699.9201087271359 usec\nrounds: 1398"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 6473.526485777167,
            "unit": "iter/sec",
            "range": "stddev: 0.00003786971821259808",
            "extra": "mean: 154.47530834964164 usec\nrounds: 1521"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 27.541820451243854,
            "unit": "iter/sec",
            "range": "stddev: 0.0009490919401274116",
            "extra": "mean: 36.308420562477295 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 63794.70867816149,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011648358096905485",
            "extra": "mean: 15.675281237585224 usec\nrounds: 8619"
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
        "date": 1794559196452,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 156.18499881244668,
            "unit": "iter/sec",
            "range": "stddev: 0.00009879671473854746",
            "extra": "mean: 6.4026635567020165 msec\nrounds: 97"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 134.83093806714544,
            "unit": "iter/sec",
            "range": "stddev: 0.00008804624694729264",
            "extra": "mean: 7.416695413792959 msec\nrounds: 87"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1048.14868562439,
            "unit": "iter/sec",
            "range": "stddev: 0.00005579565502867652",
            "extra": "mean: 954.0631150095776 usec\nrounds: 1026"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3139.7819498386393,
            "unit": "iter/sec",
            "range": "stddev: 0.0006661703255760367",
            "extra": "mean: 318.4934546334953 usec\nrounds: 1036"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.925689915387782,
            "unit": "iter/sec",
            "range": "stddev: 0.012609406239587872",
            "extra": "mean: 66.99857800000525 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44580.018681626825,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018010221771262118",
            "extra": "mean: 22.431574269665777 usec\nrounds: 6537"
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
        "date": 1794643136129,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 212.6048409052735,
            "unit": "iter/sec",
            "range": "stddev: 0.0001780030065560514",
            "extra": "mean: 4.703561761538402 msec\nrounds: 130"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 188.83708868441423,
            "unit": "iter/sec",
            "range": "stddev: 0.00011699422253285456",
            "extra": "mean: 5.295569884956268 msec\nrounds: 113"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1369.0723354890927,
            "unit": "iter/sec",
            "range": "stddev: 0.00001345625604790656",
            "extra": "mean: 730.4215957608668 usec\nrounds: 1321"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 5209.190613430281,
            "unit": "iter/sec",
            "range": "stddev: 0.000514892076610436",
            "extra": "mean: 191.9684024273964 usec\nrounds: 1071"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 23.707684131931035,
            "unit": "iter/sec",
            "range": "stddev: 0.006332657454733475",
            "extra": "mean: 42.180416882353164 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 59325.2481950377,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014766027137970923",
            "extra": "mean: 16.856229521575703 usec\nrounds: 7337"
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
        "date": 1794730806803,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 205.49143418451627,
            "unit": "iter/sec",
            "range": "stddev: 0.00009799289586104556",
            "extra": "mean: 4.866382893128641 msec\nrounds: 131"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 183.32869878381976,
            "unit": "iter/sec",
            "range": "stddev: 0.00013284119109437069",
            "extra": "mean: 5.454683345454792 msec\nrounds: 110"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1328.3304043561209,
            "unit": "iter/sec",
            "range": "stddev: 0.000020807540770373165",
            "extra": "mean: 752.8247465544749 usec\nrounds: 1306"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 5248.5973676951635,
            "unit": "iter/sec",
            "range": "stddev: 0.00005987451783311734",
            "extra": "mean: 190.52709322969724 usec\nrounds: 1019"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 24.08041806977319,
            "unit": "iter/sec",
            "range": "stddev: 0.0006516000755592889",
            "extra": "mean: 41.52751821428069 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 57826.469417076936,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014106163020396678",
            "extra": "mean: 17.2931187063737 usec\nrounds: 6832"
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
        "date": 1794817716254,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 213.03423210839938,
            "unit": "iter/sec",
            "range": "stddev: 0.00036132808479315346",
            "extra": "mean: 4.69408127559126 msec\nrounds: 127"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 184.69246290397135,
            "unit": "iter/sec",
            "range": "stddev: 0.00016755626915480664",
            "extra": "mean: 5.414406112067162 msec\nrounds: 116"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1370.7760326651614,
            "unit": "iter/sec",
            "range": "stddev: 0.000020707501058787882",
            "extra": "mean: 729.5137762627262 usec\nrounds: 1247"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 5236.632242153554,
            "unit": "iter/sec",
            "range": "stddev: 0.00015085230356325972",
            "extra": "mean: 190.96242656687917 usec\nrounds: 926"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 25.499844525863306,
            "unit": "iter/sec",
            "range": "stddev: 0.00126583695370853",
            "extra": "mean: 39.21592537498597 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 59146.38724026872,
            "unit": "iter/sec",
            "range": "stddev: 0.000001604460687543476",
            "extra": "mean: 16.907203409360033 usec\nrounds: 6922"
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
        "date": 1794908544640,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 124.80089057923023,
            "unit": "iter/sec",
            "range": "stddev: 0.00006977110762300694",
            "extra": "mean: 8.012763333328515 msec\nrounds: 81"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 109.17921927807575,
            "unit": "iter/sec",
            "range": "stddev: 0.00006322713093575879",
            "extra": "mean: 9.159252160001568 msec\nrounds: 75"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 783.343330443137,
            "unit": "iter/sec",
            "range": "stddev: 0.00006006967891404444",
            "extra": "mean: 1.2765794526319645 msec\nrounds: 760"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3464.4076918650126,
            "unit": "iter/sec",
            "range": "stddev: 0.00005733836638692248",
            "extra": "mean: 288.6496304543374 usec\nrounds: 1123"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.606291470401434,
            "unit": "iter/sec",
            "range": "stddev: 0.0006469173073973804",
            "extra": "mean: 64.07672200000744 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 34891.19056189475,
            "unit": "iter/sec",
            "range": "stddev: 0.000002210828558848207",
            "extra": "mean: 28.660529603484402 usec\nrounds: 6773"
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
        "date": 1794992471536,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 110.99621056014493,
            "unit": "iter/sec",
            "range": "stddev: 0.00018267649859281582",
            "extra": "mean: 9.00931657894875 msec\nrounds: 76"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 94.87050008619232,
            "unit": "iter/sec",
            "range": "stddev: 0.00014912556941506247",
            "extra": "mean: 10.540684397062035 msec\nrounds: 68"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 737.716334058482,
            "unit": "iter/sec",
            "range": "stddev: 0.000019227550084247732",
            "extra": "mean: 1.3555345785806145 msec\nrounds: 719"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2702.324051019401,
            "unit": "iter/sec",
            "range": "stddev: 0.0002383617234293666",
            "extra": "mean: 370.0518446789418 usec\nrounds: 940"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.587178606725223,
            "unit": "iter/sec",
            "range": "stddev: 0.0022860958756616553",
            "extra": "mean: 79.44592122222754 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29005.423814026395,
            "unit": "iter/sec",
            "range": "stddev: 0.000005114866791668961",
            "extra": "mean: 34.476310582864905 usec\nrounds: 6227"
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
        "date": 1795079970498,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 160.91659567707006,
            "unit": "iter/sec",
            "range": "stddev: 0.00006906105076712189",
            "extra": "mean: 6.2143994271841025 msec\nrounds: 103"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 139.49470778003084,
            "unit": "iter/sec",
            "range": "stddev: 0.00010112567118211515",
            "extra": "mean: 7.168730741935383 msec\nrounds: 93"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1077.7161319038764,
            "unit": "iter/sec",
            "range": "stddev: 0.00004770475571477201",
            "extra": "mean: 927.8881241514086 usec\nrounds: 1031"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 789.0282630555856,
            "unit": "iter/sec",
            "range": "stddev: 0.01224690112716996",
            "extra": "mean: 1.2673817235993634 msec\nrounds: 1089"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.016563679576539,
            "unit": "iter/sec",
            "range": "stddev: 0.07838540838252893",
            "extra": "mean: 124.74172725000088 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44728.7109638087,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016303533083466678",
            "extra": "mean: 22.35700467221443 usec\nrounds: 7491"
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
        "date": 1795165316595,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 117.61745900628149,
            "unit": "iter/sec",
            "range": "stddev: 0.00039959502233684135",
            "extra": "mean: 8.502139124996688 msec\nrounds: 80"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 103.93210200673855,
            "unit": "iter/sec",
            "range": "stddev: 0.00008422914327435219",
            "extra": "mean: 9.621666267609637 msec\nrounds: 71"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 750.2072002743432,
            "unit": "iter/sec",
            "range": "stddev: 0.00008147160519463856",
            "extra": "mean: 1.332965079026581 msec\nrounds: 658"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2687.3987257032786,
            "unit": "iter/sec",
            "range": "stddev: 0.00016059076598572703",
            "extra": "mean: 372.10704553649924 usec\nrounds: 1120"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.436400106790567,
            "unit": "iter/sec",
            "range": "stddev: 0.0018677550559895017",
            "extra": "mean: 74.4246964999661 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29926.242858840724,
            "unit": "iter/sec",
            "range": "stddev: 0.000003842530972133596",
            "extra": "mean: 33.41548769476029 usec\nrounds: 6664"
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
        "date": 1795250608182,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 151.47412241878465,
            "unit": "iter/sec",
            "range": "stddev: 0.0002498231588963576",
            "extra": "mean: 6.6017877115357875 msec\nrounds: 104"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 134.5270344756412,
            "unit": "iter/sec",
            "range": "stddev: 0.00008643278830239862",
            "extra": "mean: 7.433450115791187 msec\nrounds: 95"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1010.9284330353069,
            "unit": "iter/sec",
            "range": "stddev: 0.000017850578539423928",
            "extra": "mean: 989.1897065329399 usec\nrounds: 995"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4072.7413191949618,
            "unit": "iter/sec",
            "range": "stddev: 0.0001461730113413429",
            "extra": "mean: 245.53486745818293 usec\nrounds: 1177"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 18.85966663772233,
            "unit": "iter/sec",
            "range": "stddev: 0.001303195217772646",
            "extra": "mean: 53.02320657141633 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41465.84908076904,
            "unit": "iter/sec",
            "range": "stddev: 0.000002233740177367277",
            "extra": "mean: 24.11623111954503 usec\nrounds: 7693"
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
        "date": 1795336890918,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 120.88725320377814,
            "unit": "iter/sec",
            "range": "stddev: 0.00015406005295097398",
            "extra": "mean: 8.272170749998864 msec\nrounds: 80"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 103.30577531720094,
            "unit": "iter/sec",
            "range": "stddev: 0.0001925875178015445",
            "extra": "mean: 9.680000918917598 msec\nrounds: 74"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 819.0702672567915,
            "unit": "iter/sec",
            "range": "stddev: 0.00002704569235738828",
            "extra": "mean: 1.2208964724713713 msec\nrounds: 781"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3335.8821020448627,
            "unit": "iter/sec",
            "range": "stddev: 0.00006986520162606344",
            "extra": "mean: 299.77078607994264 usec\nrounds: 977"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.030810820818324,
            "unit": "iter/sec",
            "range": "stddev: 0.0036005082692786242",
            "extra": "mean: 76.74119544444441 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31273.786298429735,
            "unit": "iter/sec",
            "range": "stddev: 0.0000041776054482633585",
            "extra": "mean: 31.9756613560479 usec\nrounds: 6402"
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
        "date": 1795426727547,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 204.2210413559041,
            "unit": "iter/sec",
            "range": "stddev: 0.0005554716688582996",
            "extra": "mean: 4.896655081967094 msec\nrounds: 122"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 187.07015320556363,
            "unit": "iter/sec",
            "range": "stddev: 0.00007356160850696119",
            "extra": "mean: 5.345588181034638 msec\nrounds: 116"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1319.9554696082764,
            "unit": "iter/sec",
            "range": "stddev: 0.00001706416429174953",
            "extra": "mean: 757.6013153661694 usec\nrounds: 1243"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2345.407615542683,
            "unit": "iter/sec",
            "range": "stddev: 0.0010169736921021024",
            "extra": "mean: 426.365120234599 usec\nrounds: 1023"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.16912626167915,
            "unit": "iter/sec",
            "range": "stddev: 0.015217113243440723",
            "extra": "mean: 70.57598200000035 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 49196.057188776336,
            "unit": "iter/sec",
            "range": "stddev: 0.00002981866763990988",
            "extra": "mean: 20.326832212646128 usec\nrounds: 6395"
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
        "date": 1795519985484,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 151.9895565178488,
            "unit": "iter/sec",
            "range": "stddev: 0.00010929957578468112",
            "extra": "mean: 6.579399420002687 msec\nrounds: 100"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 134.35199854592705,
            "unit": "iter/sec",
            "range": "stddev: 0.0000939739650844264",
            "extra": "mean: 7.443134533336762 msec\nrounds: 90"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1013.51523902126,
            "unit": "iter/sec",
            "range": "stddev: 0.000031229393542750534",
            "extra": "mean: 986.6649868685629 usec\nrounds: 990"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1137.0323869583867,
            "unit": "iter/sec",
            "range": "stddev: 0.00835012810943094",
            "extra": "mean: 879.482424133094 usec\nrounds: 837"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.735616482910732,
            "unit": "iter/sec",
            "range": "stddev: 0.08841936991382418",
            "extra": "mean: 174.34917466666397 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41980.40255998032,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020451070423933435",
            "extra": "mean: 23.820638655649635 usec\nrounds: 7616"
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
        "date": 1795601991846,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 226.0416137105946,
            "unit": "iter/sec",
            "range": "stddev: 0.0001260268474762642",
            "extra": "mean: 4.423964170067903 msec\nrounds: 147"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 200.50677600691583,
            "unit": "iter/sec",
            "range": "stddev: 0.000022524090005697655",
            "extra": "mean: 4.987362621428356 msec\nrounds: 140"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1394.4675658909846,
            "unit": "iter/sec",
            "range": "stddev: 0.000013293133513895128",
            "extra": "mean: 717.11958345984 usec\nrounds: 1318"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 6263.64688653985,
            "unit": "iter/sec",
            "range": "stddev: 0.0003908007726362309",
            "extra": "mean: 159.65140087142072 usec\nrounds: 1836"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 27.37299019880654,
            "unit": "iter/sec",
            "range": "stddev: 0.006222760910225522",
            "extra": "mean: 36.53236247619012 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 61670.053408207794,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010561439598158357",
            "extra": "mean: 16.21532566837226 usec\nrounds: 7219"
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
        "date": 1795687178126,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 152.31569340544064,
            "unit": "iter/sec",
            "range": "stddev: 0.00006372717830230416",
            "extra": "mean: 6.565311673683919 msec\nrounds: 95"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 130.80631079090907,
            "unit": "iter/sec",
            "range": "stddev: 0.00014101068193033087",
            "extra": "mean: 7.644891090908279 msec\nrounds: 88"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 989.9149950462138,
            "unit": "iter/sec",
            "range": "stddev: 0.00001665788943657887",
            "extra": "mean: 1.0101877484473456 msec\nrounds: 966"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 453.9519646440981,
            "unit": "iter/sec",
            "range": "stddev: 0.011654811825727248",
            "extra": "mean: 2.202876246573815 msec\nrounds: 73"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.25861719184967,
            "unit": "iter/sec",
            "range": "stddev: 0.05073588400088097",
            "extra": "mean: 97.47902483333586 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41139.63330562353,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022875797282289565",
            "extra": "mean: 24.30746021898319 usec\nrounds: 6121"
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
        "date": 1795773822295,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 152.3504989456378,
            "unit": "iter/sec",
            "range": "stddev: 0.00008601763338439632",
            "extra": "mean: 6.5638117821775115 msec\nrounds: 101"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 132.6465799592902,
            "unit": "iter/sec",
            "range": "stddev: 0.0001348945346005389",
            "extra": "mean: 7.538829876404686 msec\nrounds: 89"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 979.7693622102992,
            "unit": "iter/sec",
            "range": "stddev: 0.000017572865027962682",
            "extra": "mean: 1.0206483674321696 msec\nrounds: 958"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3384.5694047030365,
            "unit": "iter/sec",
            "range": "stddev: 0.0005591289239721798",
            "extra": "mean: 295.4585592514213 usec\nrounds: 962"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.404481974915253,
            "unit": "iter/sec",
            "range": "stddev: 0.011766990030942271",
            "extra": "mean: 60.95895021428532 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 42069.913243619725,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018441598582599431",
            "extra": "mean: 23.769956315554296 usec\nrounds: 6959"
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
        "date": 1795857635529,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 143.54807563220118,
            "unit": "iter/sec",
            "range": "stddev: 0.000116107137358006",
            "extra": "mean: 6.966307249998946 msec\nrounds: 88"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 126.51503006024295,
            "unit": "iter/sec",
            "range": "stddev: 0.0000677371606697772",
            "extra": "mean: 7.904199204820388 msec\nrounds: 83"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 868.842662389774,
            "unit": "iter/sec",
            "range": "stddev: 0.000021411537401276266",
            "extra": "mean: 1.150956373676995 msec\nrounds: 851"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2747.6928278300834,
            "unit": "iter/sec",
            "range": "stddev: 0.00016595882080337079",
            "extra": "mean: 363.94170042279546 usec\nrounds: 711"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.758259905422271,
            "unit": "iter/sec",
            "range": "stddev: 0.005319171737050671",
            "extra": "mean: 78.38059480000084 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 37468.916569729954,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028921002208066813",
            "extra": "mean: 26.688788776131062 usec\nrounds: 5809"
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
        "date": 1795943697129,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 144.9059576213349,
            "unit": "iter/sec",
            "range": "stddev: 0.00013201303645635226",
            "extra": "mean: 6.901027510636784 msec\nrounds: 94"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 125.86242707234898,
            "unit": "iter/sec",
            "range": "stddev: 0.00032427628197057566",
            "extra": "mean: 7.945182873560624 msec\nrounds: 87"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1004.8901658767436,
            "unit": "iter/sec",
            "range": "stddev: 0.00001653064505524807",
            "extra": "mean: 995.1336314725728 usec\nrounds: 985"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3514.406989866515,
            "unit": "iter/sec",
            "range": "stddev: 0.000639857921269792",
            "extra": "mean: 284.54302614449966 usec\nrounds: 1071"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.666259687401274,
            "unit": "iter/sec",
            "range": "stddev: 0.05192830158318489",
            "extra": "mean: 78.94990507692403 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41911.22088588748,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016918715287598412",
            "extra": "mean: 23.859958714224053 usec\nrounds: 7000"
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
        "date": 1796034422285,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 140.1464835419209,
            "unit": "iter/sec",
            "range": "stddev: 0.0001625128218203437",
            "extra": "mean: 7.135391304348198 msec\nrounds: 92"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 121.754786965094,
            "unit": "iter/sec",
            "range": "stddev: 0.00021083072451845162",
            "extra": "mean: 8.213229433736277 msec\nrounds: 83"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 997.7092238070896,
            "unit": "iter/sec",
            "range": "stddev: 0.0000514369506221493",
            "extra": "mean: 1.002296035897282 msec\nrounds: 975"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 677.323154065682,
            "unit": "iter/sec",
            "range": "stddev: 0.01414947357500148",
            "extra": "mean: 1.4764001407561906 msec\nrounds: 952"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 7.33612589742777,
            "unit": "iter/sec",
            "range": "stddev: 0.06542776001471165",
            "extra": "mean: 136.3117282857189 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 42195.016450270494,
            "unit": "iter/sec",
            "range": "stddev: 0.000001843704289454881",
            "extra": "mean: 23.699481221403563 usec\nrounds: 6976"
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
        "date": 1796148000621,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 127.92971355342745,
            "unit": "iter/sec",
            "range": "stddev: 0.00026731744603616817",
            "extra": "mean: 7.81679230120662 msec\nrounds: 83"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 110.42242737093771,
            "unit": "iter/sec",
            "range": "stddev: 0.0002788864065487967",
            "extra": "mean: 9.05613129333536 msec\nrounds: 75"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 835.8007255139269,
            "unit": "iter/sec",
            "range": "stddev: 0.00003140801055855988",
            "extra": "mean: 1.1964574443089988 msec\nrounds: 817"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3928.788938146541,
            "unit": "iter/sec",
            "range": "stddev: 0.00006141497932914806",
            "extra": "mean: 254.5313621433081 usec\nrounds: 1157"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.330439576591596,
            "unit": "iter/sec",
            "range": "stddev: 0.0012664580664959633",
            "extra": "mean: 65.22970166667126 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 32206.15593473688,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020604589235378055",
            "extra": "mean: 31.049964547970813 usec\nrounds: 7080"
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
        "date": 1796253381219,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 115.31105366907924,
            "unit": "iter/sec",
            "range": "stddev: 0.00011389062228236437",
            "extra": "mean: 8.672195493675822 msec\nrounds: 79"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 101.63798359675286,
            "unit": "iter/sec",
            "range": "stddev: 0.0001781332789626025",
            "extra": "mean: 9.838841391890305 msec\nrounds: 74"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 686.7817009450074,
            "unit": "iter/sec",
            "range": "stddev: 0.0000273958182590211",
            "extra": "mean: 1.4560667510855432 msec\nrounds: 691"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3094.1638062091993,
            "unit": "iter/sec",
            "range": "stddev: 0.00007348966198918718",
            "extra": "mean: 323.18909489964767 usec\nrounds: 980"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.161575897694624,
            "unit": "iter/sec",
            "range": "stddev: 0.0015451455950910497",
            "extra": "mean: 70.61361018181535 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 25155.22461175158,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034028090978760626",
            "extra": "mean: 39.75317316518166 usec\nrounds: 6745"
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
        "date": 1796351320352,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 116.01925636347225,
            "unit": "iter/sec",
            "range": "stddev: 0.00011328710083146183",
            "extra": "mean: 8.619258831199009 msec\nrounds: 77"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 102.84477334167269,
            "unit": "iter/sec",
            "range": "stddev: 0.00014129508274298065",
            "extra": "mean: 9.723391549299086 msec\nrounds: 71"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 761.2578709905256,
            "unit": "iter/sec",
            "range": "stddev: 0.00003212508733648018",
            "extra": "mean: 1.3136153176305823 msec\nrounds: 743"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3277.629107556006,
            "unit": "iter/sec",
            "range": "stddev: 0.00014434493391641257",
            "extra": "mean: 305.0985841243212 usec\nrounds: 1147"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.596710228026485,
            "unit": "iter/sec",
            "range": "stddev: 0.0007281689816408882",
            "extra": "mean: 64.11608508331786 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27932.107538451055,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023276346463242104",
            "extra": "mean: 35.80109372783311 usec\nrounds: 6252"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 16.512881039928516,
            "unit": "iter/sec",
            "range": "stddev: 0.001714101102366218",
            "extra": "mean: 60.55878423528745 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 16.793935406446824,
            "unit": "iter/sec",
            "range": "stddev: 0.0009793215821710581",
            "extra": "mean: 59.545304647064555 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 15.792134778415116,
            "unit": "iter/sec",
            "range": "stddev: 0.0012004326286031834",
            "extra": "mean: 63.32266118744201 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 69.79300693090067,
            "unit": "iter/sec",
            "range": "stddev: 0.0006306534275825529",
            "extra": "mean: 14.32808305551387 msec\nrounds: 54"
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
        "date": 1796463767734,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 147.93514702606194,
            "unit": "iter/sec",
            "range": "stddev: 0.000165978667207213",
            "extra": "mean: 6.759718836956498 msec\nrounds: 92"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 130.5083416758796,
            "unit": "iter/sec",
            "range": "stddev: 0.00011762016831035123",
            "extra": "mean: 7.662345465116111 msec\nrounds: 86"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 893.2324865309733,
            "unit": "iter/sec",
            "range": "stddev: 0.000027359481977933557",
            "extra": "mean: 1.1195293667426687 msec\nrounds: 878"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2859.693995191218,
            "unit": "iter/sec",
            "range": "stddev: 0.0007184650236468314",
            "extra": "mean: 349.687764383732 usec\nrounds: 730"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.737270236155595,
            "unit": "iter/sec",
            "range": "stddev: 0.01051691665391561",
            "extra": "mean: 78.5097577000002 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 32886.91172707452,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029323485253765066",
            "extra": "mean: 30.40723337900831 usec\nrounds: 6573"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 18.33902783956323,
            "unit": "iter/sec",
            "range": "stddev: 0.0012750837277910316",
            "extra": "mean: 54.528517473683955 msec\nrounds: 19"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 18.881135698324517,
            "unit": "iter/sec",
            "range": "stddev: 0.0012085261652951312",
            "extra": "mean: 52.96291578947438 msec\nrounds: 19"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 17.572506688644452,
            "unit": "iter/sec",
            "range": "stddev: 0.0017142318312803498",
            "extra": "mean: 56.90707750000238 msec\nrounds: 18"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 82.43303062888938,
            "unit": "iter/sec",
            "range": "stddev: 0.00032311178543858847",
            "extra": "mean: 12.131059508195994 msec\nrounds: 61"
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
        "date": 1796548934154,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 128.61948678883655,
            "unit": "iter/sec",
            "range": "stddev: 0.00014245901484508247",
            "extra": "mean: 7.774871638554807 msec\nrounds: 83"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 107.58717346284135,
            "unit": "iter/sec",
            "range": "stddev: 0.0005967212743954996",
            "extra": "mean: 9.294788289473763 msec\nrounds: 76"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 841.7298807343371,
            "unit": "iter/sec",
            "range": "stddev: 0.000014284090285170186",
            "extra": "mean: 1.1880295839415678 msec\nrounds: 822"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3752.8678322238275,
            "unit": "iter/sec",
            "range": "stddev: 0.00009971452433986252",
            "extra": "mean: 266.46288777173174 usec\nrounds: 1194"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.497909275832924,
            "unit": "iter/sec",
            "range": "stddev: 0.005415468174141414",
            "extra": "mean: 68.9754626666712 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27560.28880020547,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022077208740727916",
            "extra": "mean: 36.28409002711701 usec\nrounds: 6598"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 15.38990612358421,
            "unit": "iter/sec",
            "range": "stddev: 0.0009644147274217765",
            "extra": "mean: 64.97765431249469 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 15.6770221311472,
            "unit": "iter/sec",
            "range": "stddev: 0.0010915220034545241",
            "extra": "mean: 63.78762443750041 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 14.75974581686803,
            "unit": "iter/sec",
            "range": "stddev: 0.0013832601247488762",
            "extra": "mean: 67.75184426666479 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 74.03400359951715,
            "unit": "iter/sec",
            "range": "stddev: 0.0005160702032071156",
            "extra": "mean: 13.507306796609901 msec\nrounds: 59"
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
        "date": 1796639172875,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 115.39268578306107,
            "unit": "iter/sec",
            "range": "stddev: 0.00040384328299547333",
            "extra": "mean: 8.666060532467423 msec\nrounds: 77"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 101.56135431532356,
            "unit": "iter/sec",
            "range": "stddev: 0.00008304657871066076",
            "extra": "mean: 9.84626491780762 msec\nrounds: 73"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 691.2744315656975,
            "unit": "iter/sec",
            "range": "stddev: 0.00008566133238326655",
            "extra": "mean: 1.4466034824043132 msec\nrounds: 682"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2879.653508276523,
            "unit": "iter/sec",
            "range": "stddev: 0.00018809839640158423",
            "extra": "mean: 347.26400142442884 usec\nrounds: 702"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.869520051601128,
            "unit": "iter/sec",
            "range": "stddev: 0.0007477547467071112",
            "extra": "mean: 72.1005482727254 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 24713.21209081418,
            "unit": "iter/sec",
            "range": "stddev: 0.0000040983013708182236",
            "extra": "mean: 40.46418556702699 usec\nrounds: 6111"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 12.369026083541673,
            "unit": "iter/sec",
            "range": "stddev: 0.0015873318395097755",
            "extra": "mean: 80.84710900000512 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 12.754749758432709,
            "unit": "iter/sec",
            "range": "stddev: 0.0017101331610832402",
            "extra": "mean: 78.40216538461348 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 12.162388707512472,
            "unit": "iter/sec",
            "range": "stddev: 0.0009251698492817465",
            "extra": "mean: 82.22069069230778 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 71.70910140729906,
            "unit": "iter/sec",
            "range": "stddev: 0.0001623784304548348",
            "extra": "mean: 13.945231224138768 msec\nrounds: 58"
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
        "date": 1796732265176,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 111.8566834368889,
            "unit": "iter/sec",
            "range": "stddev: 0.00017848331404578363",
            "extra": "mean: 8.940011175677437 msec\nrounds: 74"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 97.45291897763634,
            "unit": "iter/sec",
            "range": "stddev: 0.00018315606162097104",
            "extra": "mean: 10.261365287883082 msec\nrounds: 66"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 678.1587615565018,
            "unit": "iter/sec",
            "range": "stddev: 0.000037035162906710264",
            "extra": "mean: 1.4745809634676283 msec\nrounds: 657"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2655.8540121480287,
            "unit": "iter/sec",
            "range": "stddev: 0.00033315480005339035",
            "extra": "mean: 376.52672000265926 usec\nrounds: 975"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.186172624349048,
            "unit": "iter/sec",
            "range": "stddev: 0.001988147978938814",
            "extra": "mean: 65.84937658331569 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 23928.19743372315,
            "unit": "iter/sec",
            "range": "stddev: 0.000003877664636519564",
            "extra": "mean: 41.79169796512345 usec\nrounds: 5506"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 11.94029405212763,
            "unit": "iter/sec",
            "range": "stddev: 0.0015949998819178677",
            "extra": "mean: 83.7500312500102 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 12.036442158171667,
            "unit": "iter/sec",
            "range": "stddev: 0.001707094514041035",
            "extra": "mean: 83.08102900000975 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 11.53544633916835,
            "unit": "iter/sec",
            "range": "stddev: 0.0012976978903652262",
            "extra": "mean: 86.68932008330898 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 58.48806152180996,
            "unit": "iter/sec",
            "range": "stddev: 0.003127533625384544",
            "extra": "mean: 17.097506294119594 msec\nrounds: 51"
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
        "date": 1796822840985,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 184.11835538977707,
            "unit": "iter/sec",
            "range": "stddev: 0.00012021870092040885",
            "extra": "mean: 5.431289009088791 msec\nrounds: 110"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 157.20121951632987,
            "unit": "iter/sec",
            "range": "stddev: 0.00016547876481131786",
            "extra": "mean: 6.361273806124139 msec\nrounds: 98"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1311.6784379581513,
            "unit": "iter/sec",
            "range": "stddev: 0.000015471798325676722",
            "extra": "mean: 762.3819764519942 usec\nrounds: 1274"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2378.781361686756,
            "unit": "iter/sec",
            "range": "stddev: 0.0026605264898433",
            "extra": "mean: 420.3833173179547 usec\nrounds: 999"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.256912374835347,
            "unit": "iter/sec",
            "range": "stddev: 0.06549294622892385",
            "extra": "mean: 108.02738100000511 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46755.40807550501,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019807103179707756",
            "extra": "mean: 21.38790016301657 usec\nrounds: 7362"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 24.686221715941215,
            "unit": "iter/sec",
            "range": "stddev: 0.011532459135091516",
            "extra": "mean: 40.50842658332954 msec\nrounds: 24"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 26.486924756610737,
            "unit": "iter/sec",
            "range": "stddev: 0.001219135498353249",
            "extra": "mean: 37.75447731999975 msec\nrounds: 25"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 24.64662893302611,
            "unit": "iter/sec",
            "range": "stddev: 0.0018681215263601637",
            "extra": "mean: 40.57350004 msec\nrounds: 25"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 111.21548050045692,
            "unit": "iter/sec",
            "range": "stddev: 0.0004955409767284674",
            "extra": "mean: 8.991554012985555 msec\nrounds: 77"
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
        "date": 1796918147064,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 142.17198515376978,
            "unit": "iter/sec",
            "range": "stddev: 0.00025819991411937977",
            "extra": "mean: 7.033734521737346 msec\nrounds: 92"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 123.94184630058753,
            "unit": "iter/sec",
            "range": "stddev: 0.00021905040917256265",
            "extra": "mean: 8.068300012045727 msec\nrounds: 83"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 925.1202730364957,
            "unit": "iter/sec",
            "range": "stddev: 0.00006804950438229096",
            "extra": "mean: 1.0809405318918466 msec\nrounds: 925"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2907.612225070795,
            "unit": "iter/sec",
            "range": "stddev: 0.0005482534703571723",
            "extra": "mean: 343.92481616961555 usec\nrounds: 1039"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.742090902316928,
            "unit": "iter/sec",
            "range": "stddev: 0.0022334046427746903",
            "extra": "mean: 59.72969600001458 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29857.536444921447,
            "unit": "iter/sec",
            "range": "stddev: 0.00000380760946114477",
            "extra": "mean: 33.49238145768362 usec\nrounds: 7917"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 14.07901817979394,
            "unit": "iter/sec",
            "range": "stddev: 0.0011834023038313527",
            "extra": "mean: 71.02768014286605 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 14.387368815574957,
            "unit": "iter/sec",
            "range": "stddev: 0.0015404222487211423",
            "extra": "mean: 69.50541220000255 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 13.536484692845248,
            "unit": "iter/sec",
            "range": "stddev: 0.0010544865220094616",
            "extra": "mean: 73.87442328572595 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 91.21189680187307,
            "unit": "iter/sec",
            "range": "stddev: 0.00015063345987900812",
            "extra": "mean: 10.9634821230849 msec\nrounds: 65"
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
        "date": 1796918409335,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 142.17198515376978,
            "unit": "iter/sec",
            "range": "stddev: 0.00025819991411937977",
            "extra": "mean: 7.033734521737346 msec\nrounds: 92"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 123.94184630058753,
            "unit": "iter/sec",
            "range": "stddev: 0.00021905040917256265",
            "extra": "mean: 8.068300012045727 msec\nrounds: 83"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 925.1202730364957,
            "unit": "iter/sec",
            "range": "stddev: 0.00006804950438229096",
            "extra": "mean: 1.0809405318918466 msec\nrounds: 925"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2907.612225070795,
            "unit": "iter/sec",
            "range": "stddev: 0.0005482534703571723",
            "extra": "mean: 343.92481616961555 usec\nrounds: 1039"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.742090902316928,
            "unit": "iter/sec",
            "range": "stddev: 0.0022334046427746903",
            "extra": "mean: 59.72969600001458 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29857.536444921447,
            "unit": "iter/sec",
            "range": "stddev: 0.00000380760946114477",
            "extra": "mean: 33.49238145768362 usec\nrounds: 7917"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 14.07901817979394,
            "unit": "iter/sec",
            "range": "stddev: 0.0011834023038313527",
            "extra": "mean: 71.02768014286605 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 14.387368815574957,
            "unit": "iter/sec",
            "range": "stddev: 0.0015404222487211423",
            "extra": "mean: 69.50541220000255 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 13.536484692845248,
            "unit": "iter/sec",
            "range": "stddev: 0.0010544865220094616",
            "extra": "mean: 73.87442328572595 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 91.21189680187307,
            "unit": "iter/sec",
            "range": "stddev: 0.00015063345987900812",
            "extra": "mean: 10.9634821230849 msec\nrounds: 65"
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
        "date": 1797008552558,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 176.42091149194206,
            "unit": "iter/sec",
            "range": "stddev: 0.0002942899031781947",
            "extra": "mean: 5.668262291262873 msec\nrounds: 103"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 155.31387835968837,
            "unit": "iter/sec",
            "range": "stddev: 0.00007665933928140469",
            "extra": "mean: 6.438574650000817 msec\nrounds: 100"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1238.2514845460862,
            "unit": "iter/sec",
            "range": "stddev: 0.000015112190456040304",
            "extra": "mean: 807.5903905470192 usec\nrounds: 1206"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3032.2738296228767,
            "unit": "iter/sec",
            "range": "stddev: 0.0006560452960729944",
            "extra": "mean: 329.7855194444526 usec\nrounds: 720"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.24380115471398,
            "unit": "iter/sec",
            "range": "stddev: 0.008180881701161893",
            "extra": "mean: 70.20597866666023 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 40451.83593130157,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024522421840837844",
            "extra": "mean: 24.720756845209134 usec\nrounds: 7341"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 20.002249376765445,
            "unit": "iter/sec",
            "range": "stddev: 0.012691690519570229",
            "extra": "mean: 49.994377190477245 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 21.543852611877163,
            "unit": "iter/sec",
            "range": "stddev: 0.0012725007856532265",
            "extra": "mean: 46.41695327272608 msec\nrounds: 22"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 20.393422903195592,
            "unit": "iter/sec",
            "range": "stddev: 0.0009142577004031317",
            "extra": "mean: 49.0354171904758 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 102.05023514669875,
            "unit": "iter/sec",
            "range": "stddev: 0.0002714245798785103",
            "extra": "mean: 9.799095500000417 msec\nrounds: 72"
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
        "date": 1797091225286,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 171.59671890335886,
            "unit": "iter/sec",
            "range": "stddev: 0.00015061653698111066",
            "extra": "mean: 5.827617255101408 msec\nrounds: 98"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 148.65338527631738,
            "unit": "iter/sec",
            "range": "stddev: 0.00020236413604943763",
            "extra": "mean: 6.727058372341786 msec\nrounds: 94"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1190.6245046666888,
            "unit": "iter/sec",
            "range": "stddev: 0.0000262077273052557",
            "extra": "mean: 839.8953625433289 usec\nrounds: 1164"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2665.1859890988994,
            "unit": "iter/sec",
            "range": "stddev: 0.0007330097294532557",
            "extra": "mean: 375.208335962362 usec\nrounds: 634"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.934420822911617,
            "unit": "iter/sec",
            "range": "stddev: 0.008848714722873437",
            "extra": "mean: 71.76473372727153 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 38344.72800632742,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031692336525093562",
            "extra": "mean: 26.07920441722747 usec\nrounds: 6746"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 19.57836429941182,
            "unit": "iter/sec",
            "range": "stddev: 0.012587739730956315",
            "extra": "mean: 51.07678990476453 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 21.100721105990647,
            "unit": "iter/sec",
            "range": "stddev: 0.0011286636079303946",
            "extra": "mean: 47.39174528571409 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 19.881852825215343,
            "unit": "iter/sec",
            "range": "stddev: 0.001162316853018764",
            "extra": "mean: 50.29712314999841 msec\nrounds: 20"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 98.70218401776917,
            "unit": "iter/sec",
            "range": "stddev: 0.0002565151805846277",
            "extra": "mean: 10.131488071428814 msec\nrounds: 70"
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
        "date": 1797173842842,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 142.38731160169652,
            "unit": "iter/sec",
            "range": "stddev: 0.0006481833132882649",
            "extra": "mean: 7.023097695652294 msec\nrounds: 92"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 125.02599219680101,
            "unit": "iter/sec",
            "range": "stddev: 0.00007429444724652137",
            "extra": "mean: 7.998336845237103 msec\nrounds: 84"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 958.6468371823092,
            "unit": "iter/sec",
            "range": "stddev: 0.000028696965975965244",
            "extra": "mean: 1.0431370148147963 msec\nrounds: 945"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3053.411323134237,
            "unit": "iter/sec",
            "range": "stddev: 0.0001456569340338667",
            "extra": "mean: 327.5025517929662 usec\nrounds: 1004"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.7366542640671,
            "unit": "iter/sec",
            "range": "stddev: 0.0016416236408014944",
            "extra": "mean: 59.74909824999841 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29924.830811733675,
            "unit": "iter/sec",
            "range": "stddev: 0.000003272621456364595",
            "extra": "mean: 33.41706445364079 usec\nrounds: 6718"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 13.622257305952557,
            "unit": "iter/sec",
            "range": "stddev: 0.013806743150920729",
            "extra": "mean: 73.40927259999906 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 14.469338319377258,
            "unit": "iter/sec",
            "range": "stddev: 0.0011901461705122597",
            "extra": "mean: 69.11166066666681 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 13.837059273205554,
            "unit": "iter/sec",
            "range": "stddev: 0.0011942584399463325",
            "extra": "mean: 72.26969114285912 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 93.99298578843437,
            "unit": "iter/sec",
            "range": "stddev: 0.0002728862219365917",
            "extra": "mean: 10.639091753621553 msec\nrounds: 69"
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
        "date": 1797264974812,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 188.1604837817534,
            "unit": "iter/sec",
            "range": "stddev: 0.0004356296329387792",
            "extra": "mean: 5.3146121858397 msec\nrounds: 113"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 161.5700026645245,
            "unit": "iter/sec",
            "range": "stddev: 0.00045942760220166076",
            "extra": "mean: 6.189267707548088 msec\nrounds: 106"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1301.8418887521482,
            "unit": "iter/sec",
            "range": "stddev: 0.00004565028376546913",
            "extra": "mean: 768.1424362205213 usec\nrounds: 1270"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3490.562917853715,
            "unit": "iter/sec",
            "range": "stddev: 0.0008913374667022872",
            "extra": "mean: 286.48674254950316 usec\nrounds: 1208"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 23.562028923896523,
            "unit": "iter/sec",
            "range": "stddev: 0.0022079590547837108",
            "extra": "mean: 42.44116681249821 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46606.61770555581,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026069924568772965",
            "extra": "mean: 21.456180457411598 usec\nrounds: 7082"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 25.38212030049469,
            "unit": "iter/sec",
            "range": "stddev: 0.009888273250208942",
            "extra": "mean: 39.39781185185346 msec\nrounds: 27"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 26.645373815545703,
            "unit": "iter/sec",
            "range": "stddev: 0.002370373804749893",
            "extra": "mean: 37.52996699999646 msec\nrounds: 26"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 25.209756738614786,
            "unit": "iter/sec",
            "range": "stddev: 0.001198555560808076",
            "extra": "mean: 39.66718165384993 msec\nrounds: 26"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 120.94234595869345,
            "unit": "iter/sec",
            "range": "stddev: 0.00009031921295847963",
            "extra": "mean: 8.268402535713497 msec\nrounds: 84"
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
        "date": 1797367871409,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 298.6947445133051,
            "unit": "iter/sec",
            "range": "stddev: 0.00006066203273570098",
            "extra": "mean: 3.3478995475109734 msec\nrounds: 221"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 272.6571237316394,
            "unit": "iter/sec",
            "range": "stddev: 0.00010071271845832522",
            "extra": "mean: 3.6676100235849405 msec\nrounds: 212"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 2459.716776650671,
            "unit": "iter/sec",
            "range": "stddev: 0.000014959154900971583",
            "extra": "mean: 406.55087182910245 usec\nrounds: 2247"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 6180.133506183374,
            "unit": "iter/sec",
            "range": "stddev: 0.00004628378880514372",
            "extra": "mean: 161.80880218841156 usec\nrounds: 1188"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 32.88564910705202,
            "unit": "iter/sec",
            "range": "stddev: 0.0013003737705134034",
            "extra": "mean: 30.408400842103475 msec\nrounds: 19"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 72251.54067101181,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016186590319064409",
            "extra": "mean: 13.84053531195096 usec\nrounds: 7547"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 35.41305353306588,
            "unit": "iter/sec",
            "range": "stddev: 0.008664964166010796",
            "extra": "mean: 28.238174916666818 msec\nrounds: 36"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 36.74429175493581,
            "unit": "iter/sec",
            "range": "stddev: 0.0036134810221856474",
            "extra": "mean: 27.21511157894808 msec\nrounds: 38"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 35.60373509955294,
            "unit": "iter/sec",
            "range": "stddev: 0.0009183603081043548",
            "extra": "mean: 28.08694079999928 msec\nrounds: 35"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 221.75924841236832,
            "unit": "iter/sec",
            "range": "stddev: 0.00019710449361056245",
            "extra": "mean: 4.509394792592679 msec\nrounds: 135"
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
        "date": 1797425439394,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 159.8240052403924,
            "unit": "iter/sec",
            "range": "stddev: 0.00011609603139707539",
            "extra": "mean: 6.256882365673999 msec\nrounds: 134"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 148.4917760837426,
            "unit": "iter/sec",
            "range": "stddev: 0.00007510851727687045",
            "extra": "mean: 6.734379683330379 msec\nrounds: 120"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1413.8575123760415,
            "unit": "iter/sec",
            "range": "stddev: 0.000011811126015983372",
            "extra": "mean: 707.2848510168906 usec\nrounds: 1376"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2882.8285772758486,
            "unit": "iter/sec",
            "range": "stddev: 0.0001949454612803785",
            "extra": "mean: 346.8815342967627 usec\nrounds: 1108"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 17.014529173704886,
            "unit": "iter/sec",
            "range": "stddev: 0.0021108134857540568",
            "extra": "mean: 58.773298384621214 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 33233.91357974914,
            "unit": "iter/sec",
            "range": "stddev: 0.000003737120477246732",
            "extra": "mean: 30.08974545234851 usec\nrounds: 7751"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 14.136447656083453,
            "unit": "iter/sec",
            "range": "stddev: 0.0132505334486181",
            "extra": "mean: 70.739129399999 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 15.214016709348076,
            "unit": "iter/sec",
            "range": "stddev: 0.0011039555720614754",
            "extra": "mean: 65.72886168749648 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 14.390164209944349,
            "unit": "iter/sec",
            "range": "stddev: 0.0016318982886848496",
            "extra": "mean: 69.49191026666313 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 124.5859212411578,
            "unit": "iter/sec",
            "range": "stddev: 0.00009088500387281308",
            "extra": "mean: 8.026589120485978 msec\nrounds: 83"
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
        "date": 1797493397033,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 219.1693450098766,
            "unit": "iter/sec",
            "range": "stddev: 0.00020543861672167517",
            "extra": "mean: 4.562681883978511 msec\nrounds: 181"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 203.89495046469412,
            "unit": "iter/sec",
            "range": "stddev: 0.00034787457828552566",
            "extra": "mean: 4.904486343192482 msec\nrounds: 169"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1806.610990538926,
            "unit": "iter/sec",
            "range": "stddev: 0.000060496065867151365",
            "extra": "mean: 553.5225929859379 usec\nrounds: 1882"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3646.516076429277,
            "unit": "iter/sec",
            "range": "stddev: 0.00008202229375671623",
            "extra": "mean: 274.2343593283195 usec\nrounds: 1013"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 17.72291833513067,
            "unit": "iter/sec",
            "range": "stddev: 0.005961893174168978",
            "extra": "mean: 56.424116000003394 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46552.18248076156,
            "unit": "iter/sec",
            "range": "stddev: 0.000003196893561847629",
            "extra": "mean: 21.48126997941001 usec\nrounds: 8171"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 22.74417729397113,
            "unit": "iter/sec",
            "range": "stddev: 0.011025006087548516",
            "extra": "mean: 43.96729708333188 msec\nrounds: 24"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 24.06826510914956,
            "unit": "iter/sec",
            "range": "stddev: 0.0014413441703496654",
            "extra": "mean: 41.54848699999775 msec\nrounds: 25"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 22.817394785360413,
            "unit": "iter/sec",
            "range": "stddev: 0.003084495467997747",
            "extra": "mean: 43.82621282608467 msec\nrounds: 23"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 149.36695897739452,
            "unit": "iter/sec",
            "range": "stddev: 0.00024517109277332453",
            "extra": "mean: 6.694921064512949 msec\nrounds: 93"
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
        "date": 1797577486175,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 156.92708710081695,
            "unit": "iter/sec",
            "range": "stddev: 0.00006659190060185034",
            "extra": "mean: 6.372386172933647 msec\nrounds: 133"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 145.31306699293106,
            "unit": "iter/sec",
            "range": "stddev: 0.00004680181669113549",
            "extra": "mean: 6.881693578517934 msec\nrounds: 121"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1464.877610889041,
            "unit": "iter/sec",
            "range": "stddev: 0.000008958965493844207",
            "extra": "mean: 682.6508867133925 usec\nrounds: 1430"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3652.448001713749,
            "unit": "iter/sec",
            "range": "stddev: 0.00007510297842989329",
            "extra": "mean: 273.7889764702453 usec\nrounds: 1190"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 19.45022133057331,
            "unit": "iter/sec",
            "range": "stddev: 0.001548801759517398",
            "extra": "mean: 51.41329669231709 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 38982.129325016,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021333975271179923",
            "extra": "mean: 25.65278032050112 usec\nrounds: 6901"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 18.64380040343018,
            "unit": "iter/sec",
            "range": "stddev: 0.01279053921734797",
            "extra": "mean: 53.6371329000076 msec\nrounds: 20"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 19.845508826198532,
            "unit": "iter/sec",
            "range": "stddev: 0.001408413672561045",
            "extra": "mean: 50.3892346000157 msec\nrounds: 20"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 18.72404190601127,
            "unit": "iter/sec",
            "range": "stddev: 0.001886932273856732",
            "extra": "mean: 53.40727205267333 msec\nrounds: 19"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 124.83423858981763,
            "unit": "iter/sec",
            "range": "stddev: 0.000059861413433790277",
            "extra": "mean: 8.010622817076781 msec\nrounds: 82"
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
        "date": 1797663097078,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 154.71195214028916,
            "unit": "iter/sec",
            "range": "stddev: 0.00029363873546919773",
            "extra": "mean: 6.463624730772083 msec\nrounds: 130"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 141.49403955890966,
            "unit": "iter/sec",
            "range": "stddev: 0.0005890342642164519",
            "extra": "mean: 7.0674355126009365 msec\nrounds: 119"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1377.8299652484047,
            "unit": "iter/sec",
            "range": "stddev: 0.00002119451089802256",
            "extra": "mean: 725.7789605553492 usec\nrounds: 1369"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3097.675599004923,
            "unit": "iter/sec",
            "range": "stddev: 0.00014425205717959904",
            "extra": "mean: 322.8226998079571 usec\nrounds: 1036"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.022057716396382,
            "unit": "iter/sec",
            "range": "stddev: 0.0039969796363486096",
            "extra": "mean: 62.41395566667052 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31981.772057275597,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033596104918134502",
            "extra": "mean: 31.2678108708022 usec\nrounds: 7212"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 13.34447045044146,
            "unit": "iter/sec",
            "range": "stddev: 0.0016776988954094883",
            "extra": "mean: 74.93740600001989 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 13.589374821146748,
            "unit": "iter/sec",
            "range": "stddev: 0.0012285346189288258",
            "extra": "mean: 73.5869025000235 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 13.015694821274433,
            "unit": "iter/sec",
            "range": "stddev: 0.0015513481089810867",
            "extra": "mean: 76.83032014283852 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 118.78466138286507,
            "unit": "iter/sec",
            "range": "stddev: 0.00021520576476749334",
            "extra": "mean: 8.41859536709722 msec\nrounds: 79"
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
        "date": 1797750017190,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 205.81267846404052,
            "unit": "iter/sec",
            "range": "stddev: 0.00019622035040168267",
            "extra": "mean: 4.858787162496014 msec\nrounds: 160"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 189.34378013718907,
            "unit": "iter/sec",
            "range": "stddev: 0.00006708586679851584",
            "extra": "mean: 5.2813987302643355 msec\nrounds: 152"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1795.129809124048,
            "unit": "iter/sec",
            "range": "stddev: 0.00001826716113353452",
            "extra": "mean: 557.0627789240267 usec\nrounds: 1746"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2948.7132264997063,
            "unit": "iter/sec",
            "range": "stddev: 0.0012673757502355614",
            "extra": "mean: 339.13097788320977 usec\nrounds: 1040"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.67835422489058,
            "unit": "iter/sec",
            "range": "stddev: 0.044145692307124354",
            "extra": "mean: 85.62850387502863 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50837.33627254811,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019608685518059744",
            "extra": "mean: 19.67058216108767 usec\nrounds: 7534"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 24.868288838421595,
            "unit": "iter/sec",
            "range": "stddev: 0.0014726003064861428",
            "extra": "mean: 40.21185399998236 msec\nrounds: 24"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 26.109727979091694,
            "unit": "iter/sec",
            "range": "stddev: 0.0007914688173624819",
            "extra": "mean: 38.29990112500544 msec\nrounds: 24"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 23.934589328363217,
            "unit": "iter/sec",
            "range": "stddev: 0.0014636939512072788",
            "extra": "mean: 41.7805372083393 msec\nrounds: 24"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 158.64445230440936,
            "unit": "iter/sec",
            "range": "stddev: 0.00010162679946705944",
            "extra": "mean: 6.303403525773375 msec\nrounds: 97"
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
        "date": 1797839263495,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 191.87419153149577,
            "unit": "iter/sec",
            "range": "stddev: 0.00009295801868723533",
            "extra": "mean: 5.211748344153164 msec\nrounds: 154"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 174.76978913383655,
            "unit": "iter/sec",
            "range": "stddev: 0.00020537692027885408",
            "extra": "mean: 5.721812705479734 msec\nrounds: 146"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1628.7536874902542,
            "unit": "iter/sec",
            "range": "stddev: 0.000015160839743116784",
            "extra": "mean: 613.966376672276 usec\nrounds: 1569"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3139.1152790048855,
            "unit": "iter/sec",
            "range": "stddev: 0.00009860953750778602",
            "extra": "mean: 318.5610948053506 usec\nrounds: 770"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.974421143037366,
            "unit": "iter/sec",
            "range": "stddev: 0.0030869783446225386",
            "extra": "mean: 66.78054466666102 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 42546.42265841421,
            "unit": "iter/sec",
            "range": "stddev: 0.000002595433982007925",
            "extra": "mean: 23.503738681593585 usec\nrounds: 6980"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 20.184622729084406,
            "unit": "iter/sec",
            "range": "stddev: 0.0012041947592363019",
            "extra": "mean: 49.542664900002364 msec\nrounds: 20"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 20.560339348205023,
            "unit": "iter/sec",
            "range": "stddev: 0.0011572076281358788",
            "extra": "mean: 48.637329523809775 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 19.563790678475854,
            "unit": "iter/sec",
            "range": "stddev: 0.0010569938464743522",
            "extra": "mean: 51.11483845000464 msec\nrounds: 20"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 135.4176482122988,
            "unit": "iter/sec",
            "range": "stddev: 0.0001186442755534086",
            "extra": "mean: 7.384561858822615 msec\nrounds: 85"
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
        "date": 1797926096461,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 194.5098244160203,
            "unit": "iter/sec",
            "range": "stddev: 0.0001107347196306745",
            "extra": "mean: 5.141128490565011 msec\nrounds: 159"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 181.72493231136247,
            "unit": "iter/sec",
            "range": "stddev: 0.00004103453543645987",
            "extra": "mean: 5.502822245032552 msec\nrounds: 151"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1638.3279493413438,
            "unit": "iter/sec",
            "range": "stddev: 0.00006167745694770474",
            "extra": "mean: 610.3784046423854 usec\nrounds: 1594"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1660.114188730819,
            "unit": "iter/sec",
            "range": "stddev: 0.00009133319933302468",
            "extra": "mean: 602.3682026141312 usec\nrounds: 612"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.673339480031624,
            "unit": "iter/sec",
            "range": "stddev: 0.0024162202411649025",
            "extra": "mean: 63.80261215384472 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 42740.509278088335,
            "unit": "iter/sec",
            "range": "stddev: 0.000002582770712653161",
            "extra": "mean: 23.39700712253018 usec\nrounds: 7722"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 19.25241089759468,
            "unit": "iter/sec",
            "range": "stddev: 0.0115465591207032",
            "extra": "mean: 51.941546714283774 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 20.947736444958455,
            "unit": "iter/sec",
            "range": "stddev: 0.0010717322027331202",
            "extra": "mean: 47.73785476190066 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 19.903049380429543,
            "unit": "iter/sec",
            "range": "stddev: 0.0009435475112020773",
            "extra": "mean: 50.24355719999818 msec\nrounds: 20"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 139.68537952793497,
            "unit": "iter/sec",
            "range": "stddev: 0.00006518578777527133",
            "extra": "mean: 7.158945362639153 msec\nrounds: 91"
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
        "date": 1798011916841,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 259.9499584941373,
            "unit": "iter/sec",
            "range": "stddev: 0.0008724775210328602",
            "extra": "mean: 3.8468942476194052 msec\nrounds: 105"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 253.69556221665704,
            "unit": "iter/sec",
            "range": "stddev: 0.00011414307860435232",
            "extra": "mean: 3.9417323317070716 msec\nrounds: 205"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 2346.2834505302076,
            "unit": "iter/sec",
            "range": "stddev: 0.000009059486127128316",
            "extra": "mean: 426.2059640637291 usec\nrounds: 2254"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2860.450161862456,
            "unit": "iter/sec",
            "range": "stddev: 0.0000661916429095324",
            "extra": "mean: 349.5953236076989 usec\nrounds: 754"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 31.40259614952008,
            "unit": "iter/sec",
            "range": "stddev: 0.0016075685529688788",
            "extra": "mean: 31.844500857145942 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 68620.32685787266,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011920415703591288",
            "extra": "mean: 14.572941368688225 usec\nrounds: 7658"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 32.96092212299826,
            "unit": "iter/sec",
            "range": "stddev: 0.0005850764305989062",
            "extra": "mean: 30.338957031249336 msec\nrounds: 32"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 33.00918361700771,
            "unit": "iter/sec",
            "range": "stddev: 0.0007053212344443836",
            "extra": "mean: 30.294599575760436 msec\nrounds: 33"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 30.885945759780196,
            "unit": "iter/sec",
            "range": "stddev: 0.0008865850831712828",
            "extra": "mean: 32.37718565517279 msec\nrounds: 29"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 193.71523713376726,
            "unit": "iter/sec",
            "range": "stddev: 0.0012199907838332756",
            "extra": "mean: 5.16221653389849 msec\nrounds: 118"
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
        "date": 1798098613579,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 201.7251270378722,
            "unit": "iter/sec",
            "range": "stddev: 0.00007767965473717939",
            "extra": "mean: 4.957240650602036 msec\nrounds: 166"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 180.79534693523945,
            "unit": "iter/sec",
            "range": "stddev: 0.00011476568610212187",
            "extra": "mean: 5.5311158000000855 msec\nrounds: 145"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1793.9225315414335,
            "unit": "iter/sec",
            "range": "stddev: 0.000012903866090997284",
            "extra": "mean: 557.4376721500604 usec\nrounds: 1763"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1498.5400135703724,
            "unit": "iter/sec",
            "range": "stddev: 0.0019344403579339554",
            "extra": "mean: 667.316181713048 usec\nrounds: 864"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.787102935373102,
            "unit": "iter/sec",
            "range": "stddev: 0.03745038860651227",
            "extra": "mean: 72.53155392307502 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 51471.94256823464,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016607677459608145",
            "extra": "mean: 19.428060222796784 usec\nrounds: 7273"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 24.92070289448861,
            "unit": "iter/sec",
            "range": "stddev: 0.0011503939385825847",
            "extra": "mean: 40.127279083334244 msec\nrounds: 24"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 24.710185919172627,
            "unit": "iter/sec",
            "range": "stddev: 0.0012486907221173175",
            "extra": "mean: 40.46914107692327 msec\nrounds: 26"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 22.950548266221627,
            "unit": "iter/sec",
            "range": "stddev: 0.001466142997566579",
            "extra": "mean: 43.5719438333327 msec\nrounds: 24"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 153.0692849328209,
            "unit": "iter/sec",
            "range": "stddev: 0.00009853049838682384",
            "extra": "mean: 6.532989295918383 msec\nrounds: 98"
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
        "date": 1798185701872,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 205.40214120507702,
            "unit": "iter/sec",
            "range": "stddev: 0.00010497412315817488",
            "extra": "mean: 4.868498420382009 msec\nrounds: 157"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 185.61763793748543,
            "unit": "iter/sec",
            "range": "stddev: 0.0002576627759135514",
            "extra": "mean: 5.387419057324672 msec\nrounds: 157"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1802.0236376051755,
            "unit": "iter/sec",
            "range": "stddev: 0.000012160671429777481",
            "extra": "mean: 554.9316774384623 usec\nrounds: 1702"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 974.1778143517953,
            "unit": "iter/sec",
            "range": "stddev: 0.002853031646960566",
            "extra": "mean: 1.026506645160449 msec\nrounds: 62"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.186066905020104,
            "unit": "iter/sec",
            "range": "stddev: 0.06510399176144833",
            "extra": "mean: 89.39692641666734 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 51488.541223330365,
            "unit": "iter/sec",
            "range": "stddev: 0.000001406483984831583",
            "extra": "mean: 19.421797088065148 usec\nrounds: 7555"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 25.45951647050011,
            "unit": "iter/sec",
            "range": "stddev: 0.0011519069416462142",
            "extra": "mean: 39.27804368000068 msec\nrounds: 25"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 25.56609070080226,
            "unit": "iter/sec",
            "range": "stddev: 0.0011222120543230945",
            "extra": "mean: 39.11431011111214 msec\nrounds: 27"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 24.28990368476976,
            "unit": "iter/sec",
            "range": "stddev: 0.0013112447161444524",
            "extra": "mean: 41.16936868000096 msec\nrounds: 25"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 159.16321828455008,
            "unit": "iter/sec",
            "range": "stddev: 0.00014711136065622953",
            "extra": "mean: 6.2828586326535065 msec\nrounds: 98"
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
        "date": 1798271176096,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 152.74767718731184,
            "unit": "iter/sec",
            "range": "stddev: 0.00047518039358798167",
            "extra": "mean: 6.546744398435056 msec\nrounds: 128"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 141.83507696736092,
            "unit": "iter/sec",
            "range": "stddev: 0.00037469239526591146",
            "extra": "mean: 7.0504421147536025 msec\nrounds: 122"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1323.4046779437533,
            "unit": "iter/sec",
            "range": "stddev: 0.00002439241429614298",
            "extra": "mean: 755.6267683394885 usec\nrounds: 1295"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1434.8575792739307,
            "unit": "iter/sec",
            "range": "stddev: 0.00026978455629347766",
            "extra": "mean: 696.9332806577373 usec\nrounds: 791"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.550936610128446,
            "unit": "iter/sec",
            "range": "stddev: 0.0018456840886512881",
            "extra": "mean: 60.419541416649736 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[read-ethereum_accounts0-True]",
            "value": 433.70958819916274,
            "unit": "iter/sec",
            "range": "stddev: 0.0001277124813689668",
            "extra": "mean: 2.3056903218399505 msec\nrounds: 348"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[redecode-ethereum_accounts0-True]",
            "value": 4.9437916433079065,
            "unit": "iter/sec",
            "range": "stddev: 0.0320763396748362",
            "extra": "mean: 202.27389666666795 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31718.464856408416,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031303884396520957",
            "extra": "mean: 31.52737701925569 usec\nrounds: 8294"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 12.940682283331032,
            "unit": "iter/sec",
            "range": "stddev: 0.015461166120428057",
            "extra": "mean: 77.27567821428595 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 13.80150580501184,
            "unit": "iter/sec",
            "range": "stddev: 0.0011602666776638472",
            "extra": "mean: 72.45586199999009 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 13.362043184756077,
            "unit": "iter/sec",
            "range": "stddev: 0.0017735182034448766",
            "extra": "mean: 74.83885407142209 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 119.45457192142257,
            "unit": "iter/sec",
            "range": "stddev: 0.0009578705079342667",
            "extra": "mean: 8.37138322891318 msec\nrounds: 83"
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
        "date": 1798357419778,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 191.7801878143776,
            "unit": "iter/sec",
            "range": "stddev: 0.00011218935128949929",
            "extra": "mean: 5.214302954838544 msec\nrounds: 155"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 178.9556340966577,
            "unit": "iter/sec",
            "range": "stddev: 0.00012098344084471424",
            "extra": "mean: 5.587977182433267 msec\nrounds: 148"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1640.916979954835,
            "unit": "iter/sec",
            "range": "stddev: 0.000013647450380159387",
            "extra": "mean: 609.4153526447903 usec\nrounds: 1588"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2750.897487804913,
            "unit": "iter/sec",
            "range": "stddev: 0.0008362082668492323",
            "extra": "mean: 363.5177262813792 usec\nrounds: 917"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.416521876131354,
            "unit": "iter/sec",
            "range": "stddev: 0.010401598016446785",
            "extra": "mean: 69.36485849999958 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[read-ethereum_accounts0-True]",
            "value": 509.5899980822828,
            "unit": "iter/sec",
            "range": "stddev: 0.00005301709619108566",
            "extra": "mean: 1.962361906166242 msec\nrounds: 373"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[redecode-ethereum_accounts0-True]",
            "value": 4.422963561159893,
            "unit": "iter/sec",
            "range": "stddev: 0.04185763541990818",
            "extra": "mean: 226.09275120000234 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41621.68793143194,
            "unit": "iter/sec",
            "range": "stddev: 0.000003443223018815384",
            "extra": "mean: 24.02593574886756 usec\nrounds: 8031"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 18.67163801767327,
            "unit": "iter/sec",
            "range": "stddev: 0.014484899080071436",
            "extra": "mean: 53.557165100001924 msec\nrounds: 20"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 20.33321607813143,
            "unit": "iter/sec",
            "range": "stddev: 0.0017519997627185315",
            "extra": "mean: 49.180611476189924 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 19.421565909935808,
            "unit": "iter/sec",
            "range": "stddev: 0.001157829292191781",
            "extra": "mean: 51.489154100000434 msec\nrounds: 20"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 127.17640734452068,
            "unit": "iter/sec",
            "range": "stddev: 0.00032059827577799995",
            "extra": "mean: 7.863093641975603 msec\nrounds: 81"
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
        "date": 1798447540428,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 207.157225469315,
            "unit": "iter/sec",
            "range": "stddev: 0.0001019089257663858",
            "extra": "mean: 4.827251367817359 msec\nrounds: 174"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 190.57884146520442,
            "unit": "iter/sec",
            "range": "stddev: 0.00017717684229570267",
            "extra": "mean: 5.247172206063486 msec\nrounds: 165"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1802.831938073884,
            "unit": "iter/sec",
            "range": "stddev: 0.000039072793432022125",
            "extra": "mean: 554.6828735840921 usec\nrounds: 1764"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3799.829718991799,
            "unit": "iter/sec",
            "range": "stddev: 0.00021313832503841616",
            "extra": "mean: 263.16968757887605 usec\nrounds: 1546"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 20.74656468948563,
            "unit": "iter/sec",
            "range": "stddev: 0.01666345769390876",
            "extra": "mean: 48.200751062502434 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[read-ethereum_accounts0-True]",
            "value": 597.971224629658,
            "unit": "iter/sec",
            "range": "stddev: 0.000024044758693227704",
            "extra": "mean: 1.6723212736855873 msec\nrounds: 475"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[redecode-ethereum_accounts0-True]",
            "value": 6.745600417886539,
            "unit": "iter/sec",
            "range": "stddev: 0.0008802281647269952",
            "extra": "mean: 148.24477259999185 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50966.64830735601,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016704278358986535",
            "extra": "mean: 19.620674170478466 usec\nrounds: 8928"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 24.173262645153585,
            "unit": "iter/sec",
            "range": "stddev: 0.011166014671409194",
            "extra": "mean: 41.36801948000539 msec\nrounds: 25"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 25.84526304037215,
            "unit": "iter/sec",
            "range": "stddev: 0.0011185323728826635",
            "extra": "mean: 38.69180973077846 msec\nrounds: 26"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 24.592265960373673,
            "unit": "iter/sec",
            "range": "stddev: 0.0013095871475096237",
            "extra": "mean: 40.66319068000212 msec\nrounds: 25"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 155.58802393965055,
            "unit": "iter/sec",
            "range": "stddev: 0.00026748314800869937",
            "extra": "mean: 6.427229902912577 msec\nrounds: 103"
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
        "date": 1798534106693,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 151.14462669393208,
            "unit": "iter/sec",
            "range": "stddev: 0.0002791654467629046",
            "extra": "mean: 6.616179627906987 msec\nrounds: 129"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 140.6434170187919,
            "unit": "iter/sec",
            "range": "stddev: 0.0003650830590728556",
            "extra": "mean: 7.1101799230772835 msec\nrounds: 117"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_export_missing_prices",
            "value": 14.14584565125953,
            "unit": "iter/sec",
            "range": "stddev: 0.00042346077383292207",
            "extra": "mean: 70.69213284615199 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1273.6777319341593,
            "unit": "iter/sec",
            "range": "stddev: 0.000012654271389161875",
            "extra": "mean: 785.1279604939292 usec\nrounds: 1215"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2685.321961775319,
            "unit": "iter/sec",
            "range": "stddev: 0.00023473205658974022",
            "extra": "mean: 372.39482424628164 usec\nrounds: 1559"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.506661398124708,
            "unit": "iter/sec",
            "range": "stddev: 0.00201718124082575",
            "extra": "mean: 64.48841399999452 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[read-ethereum_accounts0-True]",
            "value": 428.0893498599927,
            "unit": "iter/sec",
            "range": "stddev: 0.00002397706580004254",
            "extra": "mean: 2.3359609397595427 msec\nrounds: 332"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[redecode-ethereum_accounts0-True]",
            "value": 4.82809905290559,
            "unit": "iter/sec",
            "range": "stddev: 0.002256419570161345",
            "extra": "mean: 207.12085419999653 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31417.091935748547,
            "unit": "iter/sec",
            "range": "stddev: 0.000003719080113502172",
            "extra": "mean: 31.829807865257273 usec\nrounds: 7781"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 13.4199211054531,
            "unit": "iter/sec",
            "range": "stddev: 0.0010345777091612094",
            "extra": "mean: 74.5160863571438 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 13.60973422942061,
            "unit": "iter/sec",
            "range": "stddev: 0.0012471747507259861",
            "extra": "mean: 73.47682057143093 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 12.39148598193781,
            "unit": "iter/sec",
            "range": "stddev: 0.008674466153990182",
            "extra": "mean: 80.7005714615365 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_hard_asset_reset",
            "value": 2.3311998602503268,
            "unit": "iter/sec",
            "range": "stddev: 0.0029687745072176953",
            "extra": "mean: 428.96364960000426 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 120.37638908613856,
            "unit": "iter/sec",
            "range": "stddev: 0.0000739750623048615",
            "extra": "mean: 8.307276930232748 msec\nrounds: 86"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_cost_basis_replay_boundary",
            "value": 45973.047187345925,
            "unit": "iter/sec",
            "range": "stddev: 0.000002410333323274781",
            "extra": "mean: 21.751875526650966 usec\nrounds: 4748"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_historical_balances_processing",
            "value": 19.835821051425786,
            "unit": "iter/sec",
            "range": "stddev: 0.0013922041083523117",
            "extra": "mean: 50.4138446000006 msec\nrounds: 20"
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
        "date": 1798619374608,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 154.50444153200058,
            "unit": "iter/sec",
            "range": "stddev: 0.0002382470425060392",
            "extra": "mean: 6.472305844960984 msec\nrounds: 129"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 140.73960974913385,
            "unit": "iter/sec",
            "range": "stddev: 0.0003901628307364344",
            "extra": "mean: 7.105320256198552 msec\nrounds: 121"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_export_missing_prices",
            "value": 14.571288266277834,
            "unit": "iter/sec",
            "range": "stddev: 0.001286860642129785",
            "extra": "mean: 68.62811178571552 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1324.5360391883976,
            "unit": "iter/sec",
            "range": "stddev: 0.00001846260307453196",
            "extra": "mean: 754.9813447225979 usec\nrounds: 1317"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2811.3461668992927,
            "unit": "iter/sec",
            "range": "stddev: 0.00019166439085841063",
            "extra": "mean: 355.7014827181265 usec\nrounds: 1707"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.79925576847343,
            "unit": "iter/sec",
            "range": "stddev: 0.005745347439211279",
            "extra": "mean: 63.29412059999981 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[read-ethereum_accounts0-True]",
            "value": 424.0325522858251,
            "unit": "iter/sec",
            "range": "stddev: 0.0001200371306190137",
            "extra": "mean: 2.358309508572672 msec\nrounds: 350"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[redecode-ethereum_accounts0-True]",
            "value": 4.532021653872539,
            "unit": "iter/sec",
            "range": "stddev: 0.04122628373624251",
            "extra": "mean: 220.65207900000132 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30653.798560450316,
            "unit": "iter/sec",
            "range": "stddev: 0.000004696430726991777",
            "extra": "mean: 32.62238440133175 usec\nrounds: 7911"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 13.328259912156517,
            "unit": "iter/sec",
            "range": "stddev: 0.0013322630222447245",
            "extra": "mean: 75.02854885714783 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 13.607665926031645,
            "unit": "iter/sec",
            "range": "stddev: 0.0016198547404235048",
            "extra": "mean: 73.4879887142869 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 13.100824038182715,
            "unit": "iter/sec",
            "range": "stddev: 0.0015533592715301762",
            "extra": "mean: 76.33107635714153 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_hard_asset_reset",
            "value": 2.33993128625176,
            "unit": "iter/sec",
            "range": "stddev: 0.010351691180979918",
            "extra": "mean: 427.3629767999978 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 122.1050455109791,
            "unit": "iter/sec",
            "range": "stddev: 0.0005144523124203311",
            "extra": "mean: 8.189669770116788 msec\nrounds: 87"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_cost_basis_replay_boundary",
            "value": 46898.26856348815,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024747288932942816",
            "extra": "mean: 21.3227488056677 usec\nrounds: 5024"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_historical_balances_processing",
            "value": 20.859042472561427,
            "unit": "iter/sec",
            "range": "stddev: 0.0014894851257776674",
            "extra": "mean: 47.940839149995895 msec\nrounds: 20"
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
        "date": 1798705770834,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 205.23411885035858,
            "unit": "iter/sec",
            "range": "stddev: 0.00006991538630757104",
            "extra": "mean: 4.872484193181961 msec\nrounds: 176"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 189.3969672977794,
            "unit": "iter/sec",
            "range": "stddev: 0.000056281368781501646",
            "extra": "mean: 5.279915588235105 msec\nrounds: 153"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_export_missing_prices",
            "value": 21.237128349058843,
            "unit": "iter/sec",
            "range": "stddev: 0.0005423762446875743",
            "extra": "mean: 47.08734550000102 msec\nrounds: 20"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1854.7113088452834,
            "unit": "iter/sec",
            "range": "stddev: 0.000013663908284346609",
            "extra": "mean: 539.1674678592356 usec\nrounds: 1789"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3184.6946729493184,
            "unit": "iter/sec",
            "range": "stddev: 0.0008016552543257122",
            "extra": "mean: 314.00184403671847 usec\nrounds: 1853"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 18.2431863726695,
            "unit": "iter/sec",
            "range": "stddev: 0.02165511230365182",
            "extra": "mean: 54.814985692308724 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[read-ethereum_accounts0-True]",
            "value": 590.9049329240291,
            "unit": "iter/sec",
            "range": "stddev: 0.00005965788762833842",
            "extra": "mean: 1.6923196004670467 msec\nrounds: 428"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[redecode-ethereum_accounts0-True]",
            "value": 5.154207381977085,
            "unit": "iter/sec",
            "range": "stddev: 0.036481415027987754",
            "extra": "mean: 194.0162523333342 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50671.61192216168,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018419146434335116",
            "extra": "mean: 19.734915903921365 usec\nrounds: 8740"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 25.492896200020123,
            "unit": "iter/sec",
            "range": "stddev: 0.0012903625733625508",
            "extra": "mean: 39.226614040001095 msec\nrounds: 25"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 25.98468086132206,
            "unit": "iter/sec",
            "range": "stddev: 0.0011787743887303609",
            "extra": "mean: 38.484213269230096 msec\nrounds: 26"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 24.201548536856645,
            "unit": "iter/sec",
            "range": "stddev: 0.0010668759943940093",
            "extra": "mean: 41.3196700400016 msec\nrounds: 25"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_hard_asset_reset",
            "value": 2.939461649180389,
            "unit": "iter/sec",
            "range": "stddev: 0.010035558803279436",
            "extra": "mean: 340.1983490000049 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 154.72664318619485,
            "unit": "iter/sec",
            "range": "stddev: 0.00014337197096214103",
            "extra": "mean: 6.463011020000096 msec\nrounds: 100"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_cost_basis_replay_boundary",
            "value": 62229.377394317075,
            "unit": "iter/sec",
            "range": "stddev: 0.00000115409271181673",
            "extra": "mean: 16.06958066868466 usec\nrounds: 5504"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_historical_balances_processing",
            "value": 12.934562054504374,
            "unit": "iter/sec",
            "range": "stddev: 0.057125581682540824",
            "extra": "mean: 77.31224264000161 msec\nrounds: 25"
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
        "date": 1798793549334,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 207.69464176659207,
            "unit": "iter/sec",
            "range": "stddev: 0.00032542023245946605",
            "extra": "mean: 4.814760705881875 msec\nrounds: 170"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 189.0800787928623,
            "unit": "iter/sec",
            "range": "stddev: 0.00006620644270962259",
            "extra": "mean: 5.288764455696586 msec\nrounds: 158"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_export_missing_prices",
            "value": 21.33275130544405,
            "unit": "iter/sec",
            "range": "stddev: 0.0006575629894600285",
            "extra": "mean: 46.876278904765705 msec\nrounds: 21"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1865.2974396635798,
            "unit": "iter/sec",
            "range": "stddev: 0.000018168990271146347",
            "extra": "mean: 536.1075283416234 usec\nrounds: 1870"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3686.380437220137,
            "unit": "iter/sec",
            "range": "stddev: 0.00042869132660389446",
            "extra": "mean: 271.2688006651017 usec\nrounds: 1806"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 22.300234830887277,
            "unit": "iter/sec",
            "range": "stddev: 0.0008698032892455534",
            "extra": "mean: 44.84257711111342 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[read-ethereum_accounts0-True]",
            "value": 587.7949608406145,
            "unit": "iter/sec",
            "range": "stddev: 0.00009228630774807987",
            "extra": "mean: 1.7012735164824904 msec\nrounds: 455"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[redecode-ethereum_accounts0-True]",
            "value": 6.223633795845413,
            "unit": "iter/sec",
            "range": "stddev: 0.016162044197933288",
            "extra": "mean: 160.67783433330382 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 49619.93645630806,
            "unit": "iter/sec",
            "range": "stddev: 0.000002635334600136737",
            "extra": "mean: 20.153189855060212 usec\nrounds: 8812"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 25.084083598883232,
            "unit": "iter/sec",
            "range": "stddev: 0.0017540613538218836",
            "extra": "mean: 39.86591720833369 msec\nrounds: 24"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 25.4895198814475,
            "unit": "iter/sec",
            "range": "stddev: 0.0012461133830459746",
            "extra": "mean: 39.23180996154612 msec\nrounds: 26"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 24.184037000381462,
            "unit": "iter/sec",
            "range": "stddev: 0.0012124959386325819",
            "extra": "mean: 41.34958939999251 msec\nrounds: 25"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_hard_asset_reset",
            "value": 2.9795428396484778,
            "unit": "iter/sec",
            "range": "stddev: 0.006606134892781338",
            "extra": "mean: 335.6219574000079 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 156.76344354324672,
            "unit": "iter/sec",
            "range": "stddev: 0.00009931651679295006",
            "extra": "mean: 6.379038233643594 msec\nrounds: 107"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_cost_basis_replay_boundary",
            "value": 61206.28538572895,
            "unit": "iter/sec",
            "range": "stddev: 0.00000214566306298232",
            "extra": "mean: 16.338191309893855 usec\nrounds: 5938"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_historical_balances_processing",
            "value": 23.37728989777057,
            "unit": "iter/sec",
            "range": "stddev: 0.015761329589153484",
            "extra": "mean: 42.776558119996935 msec\nrounds: 25"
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
        "date": 1798877863369,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 154.12379099113434,
            "unit": "iter/sec",
            "range": "stddev: 0.00020312023183176713",
            "extra": "mean: 6.4882909612411686 msec\nrounds: 129"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 141.5589826413589,
            "unit": "iter/sec",
            "range": "stddev: 0.00007463850911810226",
            "extra": "mean: 7.0641931818167265 msec\nrounds: 121"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_export_missing_prices",
            "value": 14.64705461207022,
            "unit": "iter/sec",
            "range": "stddev: 0.0010865038754745825",
            "extra": "mean: 68.2731120000009 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1270.0979186953402,
            "unit": "iter/sec",
            "range": "stddev: 0.00006545318817636337",
            "extra": "mean: 787.3408697710584 usec\nrounds: 1267"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2853.423070546276,
            "unit": "iter/sec",
            "range": "stddev: 0.00019013798598588528",
            "extra": "mean: 350.456267884788 usec\nrounds: 1314"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 17.25527516193484,
            "unit": "iter/sec",
            "range": "stddev: 0.0007207736485811507",
            "extra": "mean: 57.95329200000248 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[read-ethereum_accounts0-True]",
            "value": 426.38646700182636,
            "unit": "iter/sec",
            "range": "stddev: 0.000029173710002512305",
            "extra": "mean: 2.3452901942024265 msec\nrounds: 345"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bulk_transaction_decoding[redecode-ethereum_accounts0-True]",
            "value": 5.154874545766967,
            "unit": "iter/sec",
            "range": "stddev: 0.0007554535113806583",
            "extra": "mean: 193.99114199998735 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31104.507770383534,
            "unit": "iter/sec",
            "range": "stddev: 0.000004155549136268324",
            "extra": "mean: 32.14968092027355 usec\nrounds: 7086"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[fifo]",
            "value": 13.03418534444079,
            "unit": "iter/sec",
            "range": "stddev: 0.001349367047853345",
            "extra": "mean: 76.72132730769476 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[lifo]",
            "value": 13.395490270801055,
            "unit": "iter/sec",
            "range": "stddev: 0.001796978962671058",
            "extra": "mean: 74.65198957142759 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_bucket_lots_spend_and_basis_remaining[hifo]",
            "value": 12.935956267619792,
            "unit": "iter/sec",
            "range": "stddev: 0.0015303279193369418",
            "extra": "mean: 77.30391007142755 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_hard_asset_reset",
            "value": 2.2479860557064977,
            "unit": "iter/sec",
            "range": "stddev: 0.031730753203509716",
            "extra": "mean: 444.84261700000616 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_events_db_deserialization",
            "value": 121.36209602588505,
            "unit": "iter/sec",
            "range": "stddev: 0.0004499882204088709",
            "extra": "mean: 8.23980495348986 msec\nrounds: 86"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_cost_basis_replay_boundary",
            "value": 46832.88667288174,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023884447171374313",
            "extra": "mean: 21.352516811205728 usec\nrounds: 4729"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_historical_balances_processing",
            "value": 20.627560333397867,
            "unit": "iter/sec",
            "range": "stddev: 0.0016893637344580993",
            "extra": "mean: 48.478830450002874 msec\nrounds: 20"
          }
        ]
      }
    ]
  }
}