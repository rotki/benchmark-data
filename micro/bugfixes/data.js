window.BENCHMARK_DATA = {
  "lastUpdate": 1798877866879,
  "repoUrl": "https://github.com/rotki/rotki",
  "entries": {
    "rotki backend micro benchmarks (bugfixes)": [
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
        "date": 1782288268733,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 249.39220754098164,
            "unit": "iter/sec",
            "range": "stddev: 0.007941182862009595",
            "extra": "mean: 4.0097483793100235 msec\nrounds: 232"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 179.1381170097779,
            "unit": "iter/sec",
            "range": "stddev: 0.00008621688420489057",
            "extra": "mean: 5.582284868749721 msec\nrounds: 160"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1392.1690615085238,
            "unit": "iter/sec",
            "range": "stddev: 0.00003931900618301771",
            "extra": "mean: 718.3035650256601 usec\nrounds: 1361"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2540.4700649570186,
            "unit": "iter/sec",
            "range": "stddev: 0.00026761479423261165",
            "extra": "mean: 393.62794066889296 usec\nrounds: 927"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.967996123622273,
            "unit": "iter/sec",
            "range": "stddev: 0.0032219950880260076",
            "extra": "mean: 111.50763071428368 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46287.377486103935,
            "unit": "iter/sec",
            "range": "stddev: 0.000002789776722771184",
            "extra": "mean: 21.604161961869906 usec\nrounds: 5668"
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
        "date": 1782367005772,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 241.77924968082215,
            "unit": "iter/sec",
            "range": "stddev: 0.009010798154551306",
            "extra": "mean: 4.1360042324563455 msec\nrounds: 228"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 180.2936813630344,
            "unit": "iter/sec",
            "range": "stddev: 0.0000532867884332689",
            "extra": "mean: 5.546506080745156 msec\nrounds: 161"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1512.2901896921271,
            "unit": "iter/sec",
            "range": "stddev: 0.000014984705272054026",
            "extra": "mean: 661.2487516060529 usec\nrounds: 1401"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3288.1153364771244,
            "unit": "iter/sec",
            "range": "stddev: 0.0002132468519910633",
            "extra": "mean: 304.12558492288065 usec\nrounds: 1101"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.177580368735736,
            "unit": "iter/sec",
            "range": "stddev: 0.0005877098967263678",
            "extra": "mean: 98.25518087500207 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 56657.64018032921,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017507104989349331",
            "extra": "mean: 17.649870287876674 usec\nrounds: 4934"
          }
        ]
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
        "date": 1782453689637,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 243.59972284559728,
            "unit": "iter/sec",
            "range": "stddev: 0.00919603628228812",
            "extra": "mean: 4.105094982533449 msec\nrounds: 229"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 187.0951893971835,
            "unit": "iter/sec",
            "range": "stddev: 0.00006868715176499269",
            "extra": "mean: 5.344872859756457 msec\nrounds: 164"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1446.8569287066368,
            "unit": "iter/sec",
            "range": "stddev: 0.000012377702644241581",
            "extra": "mean: 691.1533408447733 usec\nrounds: 1420"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2954.188970014585,
            "unit": "iter/sec",
            "range": "stddev: 0.00022938985333295823",
            "extra": "mean: 338.50238090729283 usec\nrounds: 1058"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.15099426324121,
            "unit": "iter/sec",
            "range": "stddev: 0.0017247347560724756",
            "extra": "mean: 98.512517500005 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 55476.34029500074,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016126628252820492",
            "extra": "mean: 18.025702392811144 usec\nrounds: 4973"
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
        "date": 1782538870950,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 315.3860644549213,
            "unit": "iter/sec",
            "range": "stddev: 0.006623643603820274",
            "extra": "mean: 3.1707171390983624 msec\nrounds: 266"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 236.29936424144415,
            "unit": "iter/sec",
            "range": "stddev: 0.00014941924381876824",
            "extra": "mean: 4.231919976637041 msec\nrounds: 214"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1856.7791533194084,
            "unit": "iter/sec",
            "range": "stddev: 0.000059659917763133345",
            "extra": "mean: 538.5670117053372 usec\nrounds: 1794"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2149.9604213304206,
            "unit": "iter/sec",
            "range": "stddev: 0.0014073124146878919",
            "extra": "mean: 465.1248414057726 usec\nrounds: 1053"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.869823550168467,
            "unit": "iter/sec",
            "range": "stddev: 0.0034466117512119386",
            "extra": "mean: 84.24725066665435 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 72347.39489856893,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012136125655783285",
            "extra": "mean: 13.82219776402454 usec\nrounds: 6083"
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
        "date": 1782626874878,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 392.2935841968356,
            "unit": "iter/sec",
            "range": "stddev: 0.0059795717607082546",
            "extra": "mean: 2.5491112786036396 msec\nrounds: 341"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 314.5325775923058,
            "unit": "iter/sec",
            "range": "stddev: 0.0000476115939544023",
            "extra": "mean: 3.179320907407533 msec\nrounds: 270"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1381.7747127763087,
            "unit": "iter/sec",
            "range": "stddev: 0.000013090693457231743",
            "extra": "mean: 723.7069767985304 usec\nrounds: 1250"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2487.1501346593145,
            "unit": "iter/sec",
            "range": "stddev: 0.0002744733808400153",
            "extra": "mean: 402.06660067064195 usec\nrounds: 894"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.828096887336404,
            "unit": "iter/sec",
            "range": "stddev: 0.00227749276631584",
            "extra": "mean: 113.2746970000369 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45622.79119191945,
            "unit": "iter/sec",
            "range": "stddev: 0.000003332357916378864",
            "extra": "mean: 21.918869360564607 usec\nrounds: 5588"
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
        "date": 1782714566508,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 375.1546607576022,
            "unit": "iter/sec",
            "range": "stddev: 0.006318110162449933",
            "extra": "mean: 2.665567310240956 msec\nrounds: 332"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 314.17616962964325,
            "unit": "iter/sec",
            "range": "stddev: 0.00011031705745421475",
            "extra": "mean: 3.1829275949822 msec\nrounds: 279"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1360.0982952951588,
            "unit": "iter/sec",
            "range": "stddev: 0.000012043537259497653",
            "extra": "mean: 735.2409774052303 usec\nrounds: 1372"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2645.2143222150817,
            "unit": "iter/sec",
            "range": "stddev: 0.00025013890347186553",
            "extra": "mean: 378.0412012749908 usec\nrounds: 1098"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.274941919327945,
            "unit": "iter/sec",
            "range": "stddev: 0.0012802204893398493",
            "extra": "mean: 107.81738675000341 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46583.05979180356,
            "unit": "iter/sec",
            "range": "stddev: 0.00000248150203265907",
            "extra": "mean: 21.467031244176738 usec\nrounds: 5409"
          }
        ]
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
        "date": 1782799143223,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 404.84390766996904,
            "unit": "iter/sec",
            "range": "stddev: 0.005476876786096836",
            "extra": "mean: 2.4700878068176477 msec\nrounds: 352"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 317.38532337290314,
            "unit": "iter/sec",
            "range": "stddev: 0.00004586867204633974",
            "extra": "mean: 3.150744304660482 msec\nrounds: 279"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1399.8688065467811,
            "unit": "iter/sec",
            "range": "stddev: 0.000011678025470490731",
            "extra": "mean: 714.3526559941114 usec\nrounds: 1343"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2413.7240177871827,
            "unit": "iter/sec",
            "range": "stddev: 0.0002624986519503435",
            "extra": "mean: 414.2975719803977 usec\nrounds: 1035"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.80503557078557,
            "unit": "iter/sec",
            "range": "stddev: 0.003420492335320747",
            "extra": "mean: 113.57137537500961 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46098.98577165012,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025870268737301203",
            "extra": "mean: 21.692451216898103 usec\nrounds: 4807"
          }
        ]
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
        "date": 1782886668612,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 404.0727270598258,
            "unit": "iter/sec",
            "range": "stddev: 0.005462645281376253",
            "extra": "mean: 2.474802017142679 msec\nrounds: 350"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 317.5519736890127,
            "unit": "iter/sec",
            "range": "stddev: 0.00004008897691300116",
            "extra": "mean: 3.1490908035713465 msec\nrounds: 280"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1359.1644437071295,
            "unit": "iter/sec",
            "range": "stddev: 0.00012033187152032976",
            "extra": "mean: 735.7461450893269 usec\nrounds: 1344"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2049.648834496705,
            "unit": "iter/sec",
            "range": "stddev: 0.0007390293158314427",
            "extra": "mean: 487.8884534606396 usec\nrounds: 838"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.42867374458605,
            "unit": "iter/sec",
            "range": "stddev: 0.005166496513594806",
            "extra": "mean: 118.64262757142845 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44301.81394520135,
            "unit": "iter/sec",
            "range": "stddev: 0.000005168668446986237",
            "extra": "mean: 22.572439161000027 usec\nrounds: 5531"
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
        "date": 1782971164451,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 386.80277140290127,
            "unit": "iter/sec",
            "range": "stddev: 0.0056682045548620595",
            "extra": "mean: 2.585296884955306 msec\nrounds: 339"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 312.234731910504,
            "unit": "iter/sec",
            "range": "stddev: 0.000031679363838179216",
            "extra": "mean: 3.2027186529864666 msec\nrounds: 268"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1365.9386935113666,
            "unit": "iter/sec",
            "range": "stddev: 0.00002373908887503722",
            "extra": "mean: 732.0972784139659 usec\nrounds: 1311"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2395.1307771552133,
            "unit": "iter/sec",
            "range": "stddev: 0.000296928182326848",
            "extra": "mean: 417.5137364264249 usec\nrounds: 1013"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.796724714606755,
            "unit": "iter/sec",
            "range": "stddev: 0.0016276151928108248",
            "extra": "mean: 113.67867387500752 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45017.635986976624,
            "unit": "iter/sec",
            "range": "stddev: 0.000002715540419168087",
            "extra": "mean: 22.21351650471595 usec\nrounds: 5574"
          }
        ]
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
        "date": 1783057366553,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 385.74854245484306,
            "unit": "iter/sec",
            "range": "stddev: 0.007133551563341152",
            "extra": "mean: 2.5923623551139228 msec\nrounds: 352"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 313.0735630876436,
            "unit": "iter/sec",
            "range": "stddev: 0.00012800829864988644",
            "extra": "mean: 3.194137474073639 msec\nrounds: 270"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1392.3544587867884,
            "unit": "iter/sec",
            "range": "stddev: 0.000018370641183873243",
            "extra": "mean: 718.207920180999 usec\nrounds: 1328"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2511.9905753040425,
            "unit": "iter/sec",
            "range": "stddev: 0.0002595142378670063",
            "extra": "mean: 398.0906655587127 usec\nrounds: 903"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.16026467123699,
            "unit": "iter/sec",
            "range": "stddev: 0.0005843341462109177",
            "extra": "mean: 109.16715137500077 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46789.98851089085,
            "unit": "iter/sec",
            "range": "stddev: 0.000002826459252246062",
            "extra": "mean: 21.372093300840195 usec\nrounds: 5359"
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
        "date": 1783142714382,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 501.97240684532704,
            "unit": "iter/sec",
            "range": "stddev: 0.005249500448156898",
            "extra": "mean: 1.9921413734363498 msec\nrounds: 399"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 399.60283686524735,
            "unit": "iter/sec",
            "range": "stddev: 0.00014027520618495348",
            "extra": "mean: 2.5024847367067524 msec\nrounds: 357"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1806.5002144302885,
            "unit": "iter/sec",
            "range": "stddev: 0.000029747557333770347",
            "extra": "mean: 553.5565354556946 usec\nrounds: 1664"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2794.5751004542453,
            "unit": "iter/sec",
            "range": "stddev: 0.00033532971190761835",
            "extra": "mean: 357.8361518491504 usec\nrounds: 1080"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.357264221899054,
            "unit": "iter/sec",
            "range": "stddev: 0.07470882966241245",
            "extra": "mean: 106.86884288889411 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 72363.26792029137,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011781119630593267",
            "extra": "mean: 13.819165838412752 usec\nrounds: 8255"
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
        "date": 1783230754482,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 504.6316507116785,
            "unit": "iter/sec",
            "range": "stddev: 0.005500284464125512",
            "extra": "mean: 1.9816434395062357 msec\nrounds: 405"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 393.53602276521764,
            "unit": "iter/sec",
            "range": "stddev: 0.000029314335408600414",
            "extra": "mean: 2.541063440580119 msec\nrounds: 345"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1901.5105296362774,
            "unit": "iter/sec",
            "range": "stddev: 0.000010162727831305055",
            "extra": "mean: 525.8976926050894 usec\nrounds: 1812"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 813.7889003354383,
            "unit": "iter/sec",
            "range": "stddev: 0.006352747439795107",
            "extra": "mean: 1.2288199059827514 msec\nrounds: 1053"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.684579753933406,
            "unit": "iter/sec",
            "range": "stddev: 0.05701206619255158",
            "extra": "mean: 149.59803560000466 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 71585.54588685739,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011201584339416041",
            "extra": "mean: 13.969300472759167 usec\nrounds: 8460"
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
        "date": 1783318422659,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 395.1680531333589,
            "unit": "iter/sec",
            "range": "stddev: 0.006133964086430434",
            "extra": "mean: 2.530568936610182 msec\nrounds: 347"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 317.80038290682364,
            "unit": "iter/sec",
            "range": "stddev: 0.00002605340449003432",
            "extra": "mean: 3.146629311309519 msec\nrounds: 257"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1381.5187748986248,
            "unit": "iter/sec",
            "range": "stddev: 0.000012881788304087974",
            "extra": "mean: 723.8410495531482 usec\nrounds: 1332"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2648.352851583347,
            "unit": "iter/sec",
            "range": "stddev: 0.0002519806703720629",
            "extra": "mean: 377.59318944306796 usec\nrounds: 929"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.124574280304723,
            "unit": "iter/sec",
            "range": "stddev: 0.0019736797272975263",
            "extra": "mean: 109.59415412492035 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45364.465441405046,
            "unit": "iter/sec",
            "range": "stddev: 0.000002584452165233007",
            "extra": "mean: 22.04368530015302 usec\nrounds: 5402"
          }
        ]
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
        "date": 1783403624550,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 388.2441092647285,
            "unit": "iter/sec",
            "range": "stddev: 0.00551291018504671",
            "extra": "mean: 2.5756990927533665 msec\nrounds: 345"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 313.2615075252531,
            "unit": "iter/sec",
            "range": "stddev: 0.00010904668565558844",
            "extra": "mean: 3.192221118706666 msec\nrounds: 278"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1381.168281902191,
            "unit": "iter/sec",
            "range": "stddev: 0.000028375535160389753",
            "extra": "mean: 724.0247355106986 usec\nrounds: 1346"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2165.0897761578362,
            "unit": "iter/sec",
            "range": "stddev: 0.0003270957529260927",
            "extra": "mean: 461.8746118577115 usec\nrounds: 894"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.242934546593455,
            "unit": "iter/sec",
            "range": "stddev: 0.0012456025579940615",
            "extra": "mean: 108.19074774997262 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46039.15301339116,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032938738002511476",
            "extra": "mean: 21.72064285607373 usec\nrounds: 8694"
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
        "date": 1783486758933,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 597.6962198389228,
            "unit": "iter/sec",
            "range": "stddev: 0.00679367950564346",
            "extra": "mean: 1.6730907220217934 msec\nrounds: 554"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 565.6718603826829,
            "unit": "iter/sec",
            "range": "stddev: 0.000025563043157196335",
            "extra": "mean: 1.7678093432533297 msec\nrounds: 504"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 2686.083133298564,
            "unit": "iter/sec",
            "range": "stddev: 0.000013833749279356155",
            "extra": "mean: 372.2892964865089 usec\nrounds: 2533"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2381.992303488791,
            "unit": "iter/sec",
            "range": "stddev: 0.0016200095333914106",
            "extra": "mean: 419.81663775124184 usec\nrounds: 1245"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.729821134900849,
            "unit": "iter/sec",
            "range": "stddev: 0.06669360438675949",
            "extra": "mean: 93.19819850000144 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 100282.16491491841,
            "unit": "iter/sec",
            "range": "stddev: 7.235897641947696e-7",
            "extra": "mean: 9.971862901528123 usec\nrounds: 8782"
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
        "date": 1783577003525,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 386.1614620151294,
            "unit": "iter/sec",
            "range": "stddev: 0.007318546744264148",
            "extra": "mean: 2.5895903614556466 msec\nrounds: 332"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 316.14145595762807,
            "unit": "iter/sec",
            "range": "stddev: 0.00005426452957577807",
            "extra": "mean: 3.1631409963963355 msec\nrounds: 278"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1456.1639347943808,
            "unit": "iter/sec",
            "range": "stddev: 0.00004666796664695058",
            "extra": "mean: 686.7358654513073 usec\nrounds: 1427"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2912.563426388226,
            "unit": "iter/sec",
            "range": "stddev: 0.00023963526535955413",
            "extra": "mean: 343.3401624630256 usec\nrounds: 1071"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.525154172521892,
            "unit": "iter/sec",
            "range": "stddev: 0.0021794385749116397",
            "extra": "mean: 95.01048475001994 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 54427.57839920298,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016900402249468648",
            "extra": "mean: 18.373038621439818 usec\nrounds: 7457"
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
        "date": 1783662638820,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 437.6868570285912,
            "unit": "iter/sec",
            "range": "stddev: 0.004960796723917957",
            "extra": "mean: 2.2847384698478086 msec\nrounds: 398"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 321.23969241943666,
            "unit": "iter/sec",
            "range": "stddev: 0.000037443432729695264",
            "extra": "mean: 3.1129403482752642 msec\nrounds: 290"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1453.1155400319244,
            "unit": "iter/sec",
            "range": "stddev: 0.000009897053407056477",
            "extra": "mean: 688.1765230987967 usec\nrounds: 1407"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3581.5687264913313,
            "unit": "iter/sec",
            "range": "stddev: 0.00017904712521613056",
            "extra": "mean: 279.20726261747484 usec\nrounds: 1169"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.331988823078417,
            "unit": "iter/sec",
            "range": "stddev: 0.002308701593800409",
            "extra": "mean: 88.24576299999762 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50853.373693822876,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017065322371931369",
            "extra": "mean: 19.664378729733503 usec\nrounds: 9017"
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
        "date": 1783745689873,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 392.94435431374905,
            "unit": "iter/sec",
            "range": "stddev: 0.006248856957030395",
            "extra": "mean: 2.5448895982904065 msec\nrounds: 351"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 314.0691728479505,
            "unit": "iter/sec",
            "range": "stddev: 0.000050416917935485753",
            "extra": "mean: 3.1840119516732304 msec\nrounds: 269"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1390.469379635491,
            "unit": "iter/sec",
            "range": "stddev: 0.000011331904277699074",
            "extra": "mean: 719.1816048924056 usec\nrounds: 1349"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1475.7776169847687,
            "unit": "iter/sec",
            "range": "stddev: 0.00042207542357530997",
            "extra": "mean: 677.6088676850565 usec\nrounds: 786"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.019168130517405,
            "unit": "iter/sec",
            "range": "stddev: 0.004253904929865267",
            "extra": "mean: 124.70121385713843 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45193.96727824887,
            "unit": "iter/sec",
            "range": "stddev: 0.000002717060101107007",
            "extra": "mean: 22.12684701573619 usec\nrounds: 8210"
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
        "date": 1783832802595,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 390.9123435870375,
            "unit": "iter/sec",
            "range": "stddev: 0.006008926327158843",
            "extra": "mean: 2.558118249283033 msec\nrounds: 349"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 308.0904394112696,
            "unit": "iter/sec",
            "range": "stddev: 0.00010029456924279374",
            "extra": "mean: 3.2458001679990502 msec\nrounds: 250"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1387.7986856269197,
            "unit": "iter/sec",
            "range": "stddev: 0.00006538934954086253",
            "extra": "mean: 720.5656053408518 usec\nrounds: 1348"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2437.393360621616,
            "unit": "iter/sec",
            "range": "stddev: 0.0004054418296543837",
            "extra": "mean: 410.274359549813 usec\nrounds: 890"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.418076423699475,
            "unit": "iter/sec",
            "range": "stddev: 0.003204011093917708",
            "extra": "mean: 106.17879437499766 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46103.20816367614,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028961076891674783",
            "extra": "mean: 21.69046449977599 usec\nrounds: 6493"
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
        "date": 1783919591898,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 367.28479015916554,
            "unit": "iter/sec",
            "range": "stddev: 0.006258919970387881",
            "extra": "mean: 2.722682852090452 msec\nrounds: 311"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 306.35782945711503,
            "unit": "iter/sec",
            "range": "stddev: 0.000036775933940154176",
            "extra": "mean: 3.264156825278667 msec\nrounds: 269"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1463.172562753852,
            "unit": "iter/sec",
            "range": "stddev: 0.000015478576640546422",
            "extra": "mean: 683.4463859258609 usec\nrounds: 1350"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3015.8629529468085,
            "unit": "iter/sec",
            "range": "stddev: 0.00022692153437686239",
            "extra": "mean: 331.5800537364926 usec\nrounds: 1191"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.91660521204226,
            "unit": "iter/sec",
            "range": "stddev: 0.001050542732989936",
            "extra": "mean: 91.60356911110847 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 55290.409096293835,
            "unit": "iter/sec",
            "range": "stddev: 0.00000150517761773916",
            "extra": "mean: 18.08631942401437 usec\nrounds: 8196"
          }
        ]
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
        "date": 1784004010619,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 396.04825813351846,
            "unit": "iter/sec",
            "range": "stddev: 0.0062922730809987825",
            "extra": "mean: 2.524944825443149 msec\nrounds: 338"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 309.50828287593083,
            "unit": "iter/sec",
            "range": "stddev: 0.00008778985448856531",
            "extra": "mean: 3.2309313040286516 msec\nrounds: 273"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1471.7611912222094,
            "unit": "iter/sec",
            "range": "stddev: 0.000017580532264590792",
            "extra": "mean: 679.4580574376744 usec\nrounds: 1358"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3004.4190000394074,
            "unit": "iter/sec",
            "range": "stddev: 0.00021681213782861764",
            "extra": "mean: 332.8430555081976 usec\nrounds: 1189"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.737367795488053,
            "unit": "iter/sec",
            "range": "stddev: 0.0013996171848161714",
            "extra": "mean: 93.13269499999895 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 55717.68374409959,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016613642834030905",
            "extra": "mean: 17.94762331816958 usec\nrounds: 7359"
          }
        ]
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
        "date": 1784090419500,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 404.1542519394939,
            "unit": "iter/sec",
            "range": "stddev: 0.004613918866197212",
            "extra": "mean: 2.474302806913709 msec\nrounds: 347"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 306.7670566072158,
            "unit": "iter/sec",
            "range": "stddev: 0.00008576410708611342",
            "extra": "mean: 3.2598024411741147 msec\nrounds: 272"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1387.6488864134167,
            "unit": "iter/sec",
            "range": "stddev: 0.00001323474608868435",
            "extra": "mean: 720.6433917045453 usec\nrounds: 1302"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2530.5489041913684,
            "unit": "iter/sec",
            "range": "stddev: 0.00029067862332607093",
            "extra": "mean: 395.17118137637726 usec\nrounds: 1031"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.4601047280883,
            "unit": "iter/sec",
            "range": "stddev: 0.0015432485125641542",
            "extra": "mean: 105.7070750000122 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44083.59087615655,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029973303994538215",
            "extra": "mean: 22.684177493827278 usec\nrounds: 8389"
          }
        ]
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
        "date": 1784177533115,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 410.0884649022033,
            "unit": "iter/sec",
            "range": "stddev: 0.005045622401620214",
            "extra": "mean: 2.43849824022355 msec\nrounds: 358"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 296.9311690826861,
            "unit": "iter/sec",
            "range": "stddev: 0.00013314148598947238",
            "extra": "mean: 3.3677838641504527 msec\nrounds: 265"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1371.7515748898393,
            "unit": "iter/sec",
            "range": "stddev: 0.00001327592827298624",
            "extra": "mean: 728.9949713236573 usec\nrounds: 1360"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1680.120590589844,
            "unit": "iter/sec",
            "range": "stddev: 0.001520480777364825",
            "extra": "mean: 595.1953720470311 usec\nrounds: 1016"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.614182711602442,
            "unit": "iter/sec",
            "range": "stddev: 0.004800143158997439",
            "extra": "mean: 116.08762357142714 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46794.11150477982,
            "unit": "iter/sec",
            "range": "stddev: 0.000002524146066365915",
            "extra": "mean: 21.370210221810797 usec\nrounds: 8296"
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
        "date": 1784264100398,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 431.4082588549584,
            "unit": "iter/sec",
            "range": "stddev: 0.0047578621168528476",
            "extra": "mean: 2.3179899305919522 msec\nrounds: 389"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 324.35700681917723,
            "unit": "iter/sec",
            "range": "stddev: 0.00004004334056778779",
            "extra": "mean: 3.0830226539779386 msec\nrounds: 289"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1439.6410683169993,
            "unit": "iter/sec",
            "range": "stddev: 0.000007172555051680353",
            "extra": "mean: 694.6175835127028 usec\nrounds: 1395"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3605.3140014847722,
            "unit": "iter/sec",
            "range": "stddev: 0.00015000078052322658",
            "extra": "mean: 277.36835115836544 usec\nrounds: 1122"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.406862929955903,
            "unit": "iter/sec",
            "range": "stddev: 0.0007899428204039343",
            "extra": "mean: 87.66652200000318 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 50487.65118376961,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015746306492088714",
            "extra": "mean: 19.806823580683282 usec\nrounds: 9211"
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
        "date": 1784349521658,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 399.30604602268113,
            "unit": "iter/sec",
            "range": "stddev: 0.005336625162963473",
            "extra": "mean: 2.5043447499996 msec\nrounds: 352"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 304.43301843722963,
            "unit": "iter/sec",
            "range": "stddev: 0.0000399345197226423",
            "extra": "mean: 3.2847948134318017 msec\nrounds: 268"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1360.7975786543557,
            "unit": "iter/sec",
            "range": "stddev: 0.000015951474446413052",
            "extra": "mean: 734.8631535550383 usec\nrounds: 1322"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2489.6216370886705,
            "unit": "iter/sec",
            "range": "stddev: 0.0004011180816768735",
            "extra": "mean: 401.66746026893725 usec\nrounds: 969"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.812758620178602,
            "unit": "iter/sec",
            "range": "stddev: 0.007617635977919795",
            "extra": "mean: 113.47184724999693 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45230.33668930284,
            "unit": "iter/sec",
            "range": "stddev: 0.000003379439712242544",
            "extra": "mean: 22.109054966121974 usec\nrounds: 8387"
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
        "date": 1784437233072,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 396.62686386176523,
            "unit": "iter/sec",
            "range": "stddev: 0.005433257364926091",
            "extra": "mean: 2.521261394811941 msec\nrounds: 347"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 318.02661262656795,
            "unit": "iter/sec",
            "range": "stddev: 0.0001396458384086801",
            "extra": "mean: 3.1443909418178673 msec\nrounds: 275"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1363.7365291548354,
            "unit": "iter/sec",
            "range": "stddev: 0.00001651462040954934",
            "extra": "mean: 733.2794704998787 usec\nrounds: 1322"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2377.9957314942117,
            "unit": "iter/sec",
            "range": "stddev: 0.00028573053612644916",
            "extra": "mean: 420.5222014303831 usec\nrounds: 839"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.415000342436388,
            "unit": "iter/sec",
            "range": "stddev: 0.002102800570153971",
            "extra": "mean: 106.21348524998808 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45447.06423560556,
            "unit": "iter/sec",
            "range": "stddev: 0.000002683041805004354",
            "extra": "mean: 22.003621506019055 usec\nrounds: 8658"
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
        "date": 1784524793054,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 511.31699439937086,
            "unit": "iter/sec",
            "range": "stddev: 0.004994191266490587",
            "extra": "mean: 1.9557339399107412 msec\nrounds: 416"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 396.68662873556116,
            "unit": "iter/sec",
            "range": "stddev: 0.000025509256183566862",
            "extra": "mean: 2.520881541148741 msec\nrounds: 316"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1845.9254270953488,
            "unit": "iter/sec",
            "range": "stddev: 0.000016187872294936213",
            "extra": "mean: 541.733693745986 usec\nrounds: 1773"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2429.161825441975,
            "unit": "iter/sec",
            "range": "stddev: 0.0009776993368598552",
            "extra": "mean: 411.6646283201222 usec\nrounds: 1243"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.172242844700694,
            "unit": "iter/sec",
            "range": "stddev: 0.029430680980239123",
            "extra": "mean: 98.30673680003201 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 70439.07564041301,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011409887883885661",
            "extra": "mean: 14.196665571038102 usec\nrounds: 9446"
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
        "date": 1784610076130,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 410.65729413045597,
            "unit": "iter/sec",
            "range": "stddev: 0.004479048379455873",
            "extra": "mean: 2.4351205111732996 msec\nrounds: 358"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 312.2669206047464,
            "unit": "iter/sec",
            "range": "stddev: 0.00004654188048093665",
            "extra": "mean: 3.202388514490638 msec\nrounds: 276"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1397.9698334397606,
            "unit": "iter/sec",
            "range": "stddev: 0.000013671128974886",
            "extra": "mean: 715.3230177645967 usec\nrounds: 1351"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2655.598318748495,
            "unit": "iter/sec",
            "range": "stddev: 0.0002482542683481108",
            "extra": "mean: 376.5629737524727 usec\nrounds: 1143"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.910345158207303,
            "unit": "iter/sec",
            "range": "stddev: 0.0007475433915250161",
            "extra": "mean: 100.9046591249998 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 47095.46277642248,
            "unit": "iter/sec",
            "range": "stddev: 0.00000246836727258144",
            "extra": "mean: 21.23346796160229 usec\nrounds: 9473"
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
        "date": 1784696388769,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 381.3798073989792,
            "unit": "iter/sec",
            "range": "stddev: 0.006685800179358121",
            "extra": "mean: 2.622058065475536 msec\nrounds: 336"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 312.24503930213746,
            "unit": "iter/sec",
            "range": "stddev: 0.00005821364483570696",
            "extra": "mean: 3.2026129293678567 msec\nrounds: 269"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1373.7100033118318,
            "unit": "iter/sec",
            "range": "stddev: 0.000015879784413692517",
            "extra": "mean: 727.9556803030721 usec\nrounds: 1320"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2323.245824945014,
            "unit": "iter/sec",
            "range": "stddev: 0.0004446013272778224",
            "extra": "mean: 430.432281105538 usec\nrounds: 868"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.447637251146093,
            "unit": "iter/sec",
            "range": "stddev: 0.0015328710067985902",
            "extra": "mean: 105.8465702500051 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45889.75871832639,
            "unit": "iter/sec",
            "range": "stddev: 0.000003784418681915845",
            "extra": "mean: 21.791354496720054 usec\nrounds: 7261"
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
        "date": 1784783126118,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 378.67212908044087,
            "unit": "iter/sec",
            "range": "stddev: 0.007765057858777948",
            "extra": "mean: 2.6408069757559876 msec\nrounds: 330"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 299.58269524762966,
            "unit": "iter/sec",
            "range": "stddev: 0.00005393787320415088",
            "extra": "mean: 3.3379765115385522 msec\nrounds: 260"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1479.7538701856292,
            "unit": "iter/sec",
            "range": "stddev: 0.000016116093554380164",
            "extra": "mean: 675.7880618852877 usec\nrounds: 1422"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2865.688034661109,
            "unit": "iter/sec",
            "range": "stddev: 0.00022663706111469056",
            "extra": "mean: 348.9563371535165 usec\nrounds: 1047"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.882897284093417,
            "unit": "iter/sec",
            "range": "stddev: 0.0016288689274583685",
            "extra": "mean: 91.88729562499987 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 55234.36683085131,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016365197115638816",
            "extra": "mean: 18.1046702872938 usec\nrounds: 7549"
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
        "date": 1784869277081,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 404.4636526208135,
            "unit": "iter/sec",
            "range": "stddev: 0.0053706493997207425",
            "extra": "mean: 2.4724100509904274 msec\nrounds: 353"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 320.4465244805283,
            "unit": "iter/sec",
            "range": "stddev: 0.00013996044097306623",
            "extra": "mean: 3.1206454856113264 msec\nrounds: 278"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1372.0835998374537,
            "unit": "iter/sec",
            "range": "stddev: 0.000016451941194192843",
            "extra": "mean: 728.8185647860428 usec\nrounds: 1312"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2579.0941079180698,
            "unit": "iter/sec",
            "range": "stddev: 0.00030031370781441783",
            "extra": "mean: 387.7330404229542 usec\nrounds: 1039"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.308682946413288,
            "unit": "iter/sec",
            "range": "stddev: 0.00206426421734282",
            "extra": "mean: 107.42658287500362 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46235.710968078056,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027382129142820445",
            "extra": "mean: 21.628303730214455 usec\nrounds: 6756"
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
        "date": 1784955439482,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 514.8924923860709,
            "unit": "iter/sec",
            "range": "stddev: 0.004573328137764128",
            "extra": "mean: 1.9421530023983944 msec\nrounds: 417"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 398.78561575104453,
            "unit": "iter/sec",
            "range": "stddev: 0.00003589217021974016",
            "extra": "mean: 2.50761301436781 msec\nrounds: 348"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1816.8561988886797,
            "unit": "iter/sec",
            "range": "stddev: 0.000011596424243270546",
            "extra": "mean: 550.4012924147063 usec\nrounds: 1727"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2461.0640287979663,
            "unit": "iter/sec",
            "range": "stddev: 0.0009739379535843574",
            "extra": "mean: 406.3283150290162 usec\nrounds: 1038"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.837511452052773,
            "unit": "iter/sec",
            "range": "stddev: 0.009377421813915267",
            "extra": "mean: 84.47721499999794 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 70504.04781840932,
            "unit": "iter/sec",
            "range": "stddev: 0.000001058025384059307",
            "extra": "mean: 14.183582800460002 usec\nrounds: 10163"
          }
        ]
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
        "date": 1785042717680,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 388.9672059842112,
            "unit": "iter/sec",
            "range": "stddev: 0.006118007520290373",
            "extra": "mean: 2.5709108238821337 msec\nrounds: 335"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 306.42676107736594,
            "unit": "iter/sec",
            "range": "stddev: 0.00003167380822859256",
            "extra": "mean: 3.263422543396992 msec\nrounds: 265"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1358.762580681322,
            "unit": "iter/sec",
            "range": "stddev: 0.00002782866126850523",
            "extra": "mean: 735.9637468810567 usec\nrounds: 1363"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2524.550815319898,
            "unit": "iter/sec",
            "range": "stddev: 0.00024791468273413183",
            "extra": "mean: 396.1100699307117 usec\nrounds: 1001"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.275255371112827,
            "unit": "iter/sec",
            "range": "stddev: 0.003285464240017087",
            "extra": "mean: 107.81374312500702 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46392.642784761716,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026754265370999006",
            "extra": "mean: 21.55514193574813 usec\nrounds: 8849"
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
        "date": 1785129897122,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 400.5742424132048,
            "unit": "iter/sec",
            "range": "stddev: 0.0047066459171760475",
            "extra": "mean: 2.4964161299429457 msec\nrounds: 354"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 299.67819051898954,
            "unit": "iter/sec",
            "range": "stddev: 0.00003697631242330745",
            "extra": "mean: 3.336912833957577 msec\nrounds: 265"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1363.2087665362887,
            "unit": "iter/sec",
            "range": "stddev: 0.000013788705774474791",
            "extra": "mean: 733.563357680608 usec\nrounds: 1328"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2763.1908738844554,
            "unit": "iter/sec",
            "range": "stddev: 0.00021067351957323544",
            "extra": "mean: 361.900442510587 usec\nrounds: 1322"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.6956683267387,
            "unit": "iter/sec",
            "range": "stddev: 0.0010153364671287356",
            "extra": "mean: 103.13884162499676 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45177.51374808312,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025690394863471808",
            "extra": "mean: 22.13490555447908 usec\nrounds: 9275"
          }
        ]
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
        "date": 1785214574192,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 392.3728216687259,
            "unit": "iter/sec",
            "range": "stddev: 0.00567414742848229",
            "extra": "mean: 2.5485964999999005 msec\nrounds: 338"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 308.46321414176884,
            "unit": "iter/sec",
            "range": "stddev: 0.0000352561951954949",
            "extra": "mean: 3.241877650734725 msec\nrounds: 272"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1380.1433271387468,
            "unit": "iter/sec",
            "range": "stddev: 0.00024261417419953145",
            "extra": "mean: 724.5624279277984 usec\nrounds: 1332"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2346.3950919008994,
            "unit": "iter/sec",
            "range": "stddev: 0.0002604894384829311",
            "extra": "mean: 426.18568520353665 usec\nrounds: 1007"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.453840345879266,
            "unit": "iter/sec",
            "range": "stddev: 0.0027514677947240106",
            "extra": "mean: 105.7771195000008 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45863.828480237244,
            "unit": "iter/sec",
            "range": "stddev: 0.00000266513999460129",
            "extra": "mean: 21.803674772395 usec\nrounds: 9006"
          }
        ]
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
        "date": 1785301255566,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 410.7565879310345,
            "unit": "iter/sec",
            "range": "stddev: 0.005078836309597975",
            "extra": "mean: 2.4345318599440176 msec\nrounds: 357"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 302.43406671997,
            "unit": "iter/sec",
            "range": "stddev: 0.000034325655077164565",
            "extra": "mean: 3.306505814128144 msec\nrounds: 269"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1396.6909298550702,
            "unit": "iter/sec",
            "range": "stddev: 0.000016081014467596575",
            "extra": "mean: 715.9780153392752 usec\nrounds: 1369"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2566.3803583745366,
            "unit": "iter/sec",
            "range": "stddev: 0.00026641856236667665",
            "extra": "mean: 389.65385498561403 usec\nrounds: 993"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.776498920471386,
            "unit": "iter/sec",
            "range": "stddev: 0.0014697526770233497",
            "extra": "mean: 102.28610550000283 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46021.35763090711,
            "unit": "iter/sec",
            "range": "stddev: 0.000002581746028361746",
            "extra": "mean: 21.729041720586228 usec\nrounds: 9300"
          }
        ]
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
        "date": 1785386909080,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 384.7945892693916,
            "unit": "iter/sec",
            "range": "stddev: 0.0066183369492105225",
            "extra": "mean: 2.5987891407171215 msec\nrounds: 334"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 299.0731897170191,
            "unit": "iter/sec",
            "range": "stddev: 0.00013924449212653542",
            "extra": "mean: 3.343663137930193 msec\nrounds: 261"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1374.5714267685864,
            "unit": "iter/sec",
            "range": "stddev: 0.0000171117224415309",
            "extra": "mean: 727.4994813116781 usec\nrounds: 1311"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2501.944085646197,
            "unit": "iter/sec",
            "range": "stddev: 0.0002648752348451261",
            "extra": "mean: 399.6891879946717 usec\nrounds: 883"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.9916831089892,
            "unit": "iter/sec",
            "range": "stddev: 0.003906658321779179",
            "extra": "mean: 111.21388375000407 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45922.166805064146,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031086983311346795",
            "extra": "mean: 21.77597595176461 usec\nrounds: 7984"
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
        "date": 1785474870455,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 479.51348212514773,
            "unit": "iter/sec",
            "range": "stddev: 0.006567175664298922",
            "extra": "mean: 2.0854470985218536 msec\nrounds: 406"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 383.177478428532,
            "unit": "iter/sec",
            "range": "stddev: 0.000066821230234841",
            "extra": "mean: 2.6097567218750672 msec\nrounds: 320"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1872.4661826404838,
            "unit": "iter/sec",
            "range": "stddev: 0.000010655128358090548",
            "extra": "mean: 534.0550388951946 usec\nrounds: 1774"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 371.8735070558448,
            "unit": "iter/sec",
            "range": "stddev: 0.009875084916816382",
            "extra": "mean: 2.6890864259653444 msec\nrounds: 932"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 4.221304787479065,
            "unit": "iter/sec",
            "range": "stddev: 0.0881235791347893",
            "extra": "mean: 236.89357919999736 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 70852.26752148298,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012348832412228378",
            "extra": "mean: 14.113874332910967 usec\nrounds: 7870"
          }
        ]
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
        "date": 1785560714903,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 506.8662419647891,
            "unit": "iter/sec",
            "range": "stddev: 0.005167202231044392",
            "extra": "mean: 1.97290708515851 msec\nrounds: 411"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 400.25042150684015,
            "unit": "iter/sec",
            "range": "stddev: 0.0001058687895396888",
            "extra": "mean: 2.498435844827487 msec\nrounds: 348"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1867.4290535279195,
            "unit": "iter/sec",
            "range": "stddev: 0.00001150462182861029",
            "extra": "mean: 535.4955777895898 usec\nrounds: 1819"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2672.529041796128,
            "unit": "iter/sec",
            "range": "stddev: 0.0005172732029158696",
            "extra": "mean: 374.17741186749817 usec\nrounds: 1146"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.119744809415344,
            "unit": "iter/sec",
            "range": "stddev: 0.005763969341604697",
            "extra": "mean: 82.50998810000851 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 71561.54722350658,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011203582508491445",
            "extra": "mean: 13.973985174981228 usec\nrounds: 9511"
          }
        ]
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
        "date": 1785647276211,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 563.1660993320216,
            "unit": "iter/sec",
            "range": "stddev: 0.0034314904610301704",
            "extra": "mean: 1.7756750649339732 msec\nrounds: 462"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 422.8593916421099,
            "unit": "iter/sec",
            "range": "stddev: 0.0001373270344796404",
            "extra": "mean: 2.364852288408808 msec\nrounds: 371"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 2049.2978234426228,
            "unit": "iter/sec",
            "range": "stddev: 0.000032331537823248365",
            "extra": "mean: 487.9720207383505 usec\nrounds: 1977"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1675.0510038288405,
            "unit": "iter/sec",
            "range": "stddev: 0.0010075623620118862",
            "extra": "mean: 596.9967467940945 usec\nrounds: 936"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.89896583128136,
            "unit": "iter/sec",
            "range": "stddev: 0.007966277958975669",
            "extra": "mean: 101.0206537777852 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 69671.163122597,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018174788505654276",
            "extra": "mean: 14.353140599078962 usec\nrounds: 10249"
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
        "date": 1785734140406,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 414.17592593422137,
            "unit": "iter/sec",
            "range": "stddev: 0.00443340965720329",
            "extra": "mean: 2.4144329435478054 msec\nrounds: 372"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 313.80546056146403,
            "unit": "iter/sec",
            "range": "stddev: 0.00002895767625704606",
            "extra": "mean: 3.186687695653191 msec\nrounds: 276"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1388.7054703100766,
            "unit": "iter/sec",
            "range": "stddev: 0.000012060613597652251",
            "extra": "mean: 720.095096749864 usec\nrounds: 1354"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2347.4256584425134,
            "unit": "iter/sec",
            "range": "stddev: 0.0004111319828300245",
            "extra": "mean: 425.99858121321165 usec\nrounds: 1022"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.259046236896644,
            "unit": "iter/sec",
            "range": "stddev: 0.004236984168874838",
            "extra": "mean: 108.00248475000274 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46032.63516867639,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026590296202633148",
            "extra": "mean: 21.72371832148478 usec\nrounds: 7221"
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
        "date": 1785819339703,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 424.971745209921,
            "unit": "iter/sec",
            "range": "stddev: 0.004788938402743294",
            "extra": "mean: 2.353097614774449 msec\nrounds: 379"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 327.25446072709,
            "unit": "iter/sec",
            "range": "stddev: 0.00004025340122862864",
            "extra": "mean: 3.0557261092124217 msec\nrounds: 293"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1423.2252166083522,
            "unit": "iter/sec",
            "range": "stddev: 0.000009944066115506224",
            "extra": "mean: 702.6294843082331 usec\nrounds: 1402"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3559.1522978875673,
            "unit": "iter/sec",
            "range": "stddev: 0.00015315111646757476",
            "extra": "mean: 280.9657795744007 usec\nrounds: 1175"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.7926952356096,
            "unit": "iter/sec",
            "range": "stddev: 0.03564680570910683",
            "extra": "mean: 102.11693266667352 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 51178.8508335159,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013811058268478007",
            "extra": "mean: 19.53932110068251 usec\nrounds: 8284"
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
        "date": 1785905763718,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 402.7990179667342,
            "unit": "iter/sec",
            "range": "stddev: 0.0050177108730261365",
            "extra": "mean: 2.482627701149427 msec\nrounds: 348"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 311.5730433742402,
            "unit": "iter/sec",
            "range": "stddev: 0.00005128960437478926",
            "extra": "mean: 3.2095202754715473 msec\nrounds: 265"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1321.0091624651277,
            "unit": "iter/sec",
            "range": "stddev: 0.00008035092110058218",
            "extra": "mean: 756.9970204702485 usec\nrounds: 1319"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2389.2523430191154,
            "unit": "iter/sec",
            "range": "stddev: 0.0002640789391347255",
            "extra": "mean: 418.5409728368735 usec\nrounds: 994"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.47409528030117,
            "unit": "iter/sec",
            "range": "stddev: 0.0017563024164184106",
            "extra": "mean: 105.55097562500038 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44859.9369424869,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030821772331809637",
            "extra": "mean: 22.291605119330846 usec\nrounds: 9337"
          }
        ]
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
        "date": 1785992222513,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 383.3083985923105,
            "unit": "iter/sec",
            "range": "stddev: 0.005989268609046818",
            "extra": "mean: 2.608865351431047 msec\nrounds: 350"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 294.69673718478657,
            "unit": "iter/sec",
            "range": "stddev: 0.00015263876478370254",
            "extra": "mean: 3.393318872658438 msec\nrounds: 267"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1380.7807085944685,
            "unit": "iter/sec",
            "range": "stddev: 0.000012300763518342623",
            "extra": "mean: 724.2279630470252 usec\nrounds: 1326"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2480.448028032208,
            "unit": "iter/sec",
            "range": "stddev: 0.00028249773246820283",
            "extra": "mean: 403.15297426059 usec\nrounds: 1049"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.26264943183271,
            "unit": "iter/sec",
            "range": "stddev: 0.008781722921679735",
            "extra": "mean: 107.96047150001442 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45247.21957077779,
            "unit": "iter/sec",
            "range": "stddev: 0.000002612885678643257",
            "extra": "mean: 22.100805518795553 usec\nrounds: 9024"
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
        "date": 1786076620157,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 400.4795455839939,
            "unit": "iter/sec",
            "range": "stddev: 0.005217080193725408",
            "extra": "mean: 2.4970064289844403 msec\nrounds: 345"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 315.92141099615156,
            "unit": "iter/sec",
            "range": "stddev: 0.00004401779139780541",
            "extra": "mean: 3.165344181158338 msec\nrounds: 276"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1377.3660758263488,
            "unit": "iter/sec",
            "range": "stddev: 0.00001711606554522657",
            "extra": "mean: 726.0233989718756 usec\nrounds: 1168"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2268.4343278721194,
            "unit": "iter/sec",
            "range": "stddev: 0.00042497856918473776",
            "extra": "mean: 440.8326869828492 usec\nrounds: 968"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.261278110696335,
            "unit": "iter/sec",
            "range": "stddev: 0.0033198703897424674",
            "extra": "mean: 107.97645725000393 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46317.82828202985,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028004501193618755",
            "extra": "mean: 21.58995870685014 usec\nrounds: 8815"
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
        "date": 1786159318078,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 395.4717164649225,
            "unit": "iter/sec",
            "range": "stddev: 0.0056741166430100565",
            "extra": "mean: 2.528625836858545 msec\nrounds: 331"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 309.9036408974849,
            "unit": "iter/sec",
            "range": "stddev: 0.0000856009853081064",
            "extra": "mean: 3.226809459559711 msec\nrounds: 272"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1475.3658831949429,
            "unit": "iter/sec",
            "range": "stddev: 0.000014040911029040472",
            "extra": "mean: 677.7979695683855 usec\nrounds: 1413"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3354.4495838261555,
            "unit": "iter/sec",
            "range": "stddev: 0.00020576007927395457",
            "extra": "mean: 298.1115008619027 usec\nrounds: 1160"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.804045272239339,
            "unit": "iter/sec",
            "range": "stddev: 0.0014681804828192957",
            "extra": "mean: 92.55792388888533 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 54760.16518207374,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017699203160247397",
            "extra": "mean: 18.2614496628173 usec\nrounds: 8304"
          }
        ]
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
        "date": 1786246180930,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 486.2609834666607,
            "unit": "iter/sec",
            "range": "stddev: 0.003920932524108766",
            "extra": "mean: 2.0565088172832247 msec\nrounds: 405"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 371.28550139292264,
            "unit": "iter/sec",
            "range": "stddev: 0.0000844160096960639",
            "extra": "mean: 2.6933451380363054 msec\nrounds: 326"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1746.5931079587895,
            "unit": "iter/sec",
            "range": "stddev: 0.00001457960675891855",
            "extra": "mean: 572.543195918528 usec\nrounds: 1715"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2145.359452885348,
            "unit": "iter/sec",
            "range": "stddev: 0.0007208699309289286",
            "extra": "mean: 466.12235476673834 usec\nrounds: 902"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.649228612078677,
            "unit": "iter/sec",
            "range": "stddev: 0.008122450099703731",
            "extra": "mean: 103.63522725000252 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 59720.971616751725,
            "unit": "iter/sec",
            "range": "stddev: 0.000001848807023095489",
            "extra": "mean: 16.744536683316454 usec\nrounds: 9214"
          }
        ]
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
        "date": 1786333179001,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 386.50686542658985,
            "unit": "iter/sec",
            "range": "stddev: 0.006533500441003349",
            "extra": "mean: 2.5872761636363024 msec\nrounds: 330"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 293.2541968695777,
            "unit": "iter/sec",
            "range": "stddev: 0.00004838340842147047",
            "extra": "mean: 3.410010873415535 msec\nrounds: 237"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1385.339508856717,
            "unit": "iter/sec",
            "range": "stddev: 0.00001919246570294538",
            "extra": "mean: 721.84471287134 usec\nrounds: 1313"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2401.6797298292154,
            "unit": "iter/sec",
            "range": "stddev: 0.0002947535374096612",
            "extra": "mean: 416.3752508629077 usec\nrounds: 869"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.162206823152957,
            "unit": "iter/sec",
            "range": "stddev: 0.004785527250257498",
            "extra": "mean: 109.14401075000768 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 47221.796854692584,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030641124447567285",
            "extra": "mean: 21.176661343004923 usec\nrounds: 8265"
          }
        ]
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
        "date": 1786419155753,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 401.2118391483197,
            "unit": "iter/sec",
            "range": "stddev: 0.00534874731805259",
            "extra": "mean: 2.4924488821734907 msec\nrounds: 331"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 310.5467185825474,
            "unit": "iter/sec",
            "range": "stddev: 0.00003802002655500523",
            "extra": "mean: 3.2201274080897653 msec\nrounds: 272"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1393.936470231503,
            "unit": "iter/sec",
            "range": "stddev: 0.000016078248518756946",
            "extra": "mean: 717.3928090380771 usec\nrounds: 1372"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3261.8363783480204,
            "unit": "iter/sec",
            "range": "stddev: 0.00020663128359460926",
            "extra": "mean: 306.57577021274653 usec\nrounds: 1175"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.032181518257158,
            "unit": "iter/sec",
            "range": "stddev: 0.0007372920856111505",
            "extra": "mean: 90.64390377778864 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 54876.875610630384,
            "unit": "iter/sec",
            "range": "stddev: 0.000001572810291620291",
            "extra": "mean: 18.222611780877088 usec\nrounds: 8369"
          }
        ]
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
        "date": 1786506681834,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 384.1150245118294,
            "unit": "iter/sec",
            "range": "stddev: 0.006954500393581874",
            "extra": "mean: 2.6033868403635 msec\nrounds: 332"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 311.5284253793312,
            "unit": "iter/sec",
            "range": "stddev: 0.0001023548013836818",
            "extra": "mean: 3.209979952174041 msec\nrounds: 230"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1499.5943917158215,
            "unit": "iter/sec",
            "range": "stddev: 0.000015931943540197336",
            "extra": "mean: 666.8469857744732 usec\nrounds: 1406"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3095.8839263167256,
            "unit": "iter/sec",
            "range": "stddev: 0.00020705981231919",
            "extra": "mean: 323.0095261322451 usec\nrounds: 1148"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.79031984760547,
            "unit": "iter/sec",
            "range": "stddev: 0.0017128082508319135",
            "extra": "mean: 92.67565874999661 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 54947.256805279736,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016175094376602308",
            "extra": "mean: 18.1992706850456 usec\nrounds: 8013"
          }
        ]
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
        "date": 1786593237549,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 505.5834456918718,
            "unit": "iter/sec",
            "range": "stddev: 0.005016278005718165",
            "extra": "mean: 1.977912861904602 msec\nrounds: 420"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 394.7999160412224,
            "unit": "iter/sec",
            "range": "stddev: 0.0000860244662466099",
            "extra": "mean: 2.5329286034994665 msec\nrounds: 343"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1674.4316663444145,
            "unit": "iter/sec",
            "range": "stddev: 0.0001375979702650406",
            "extra": "mean: 597.217563487186 usec\nrounds: 1835"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 574.8003075373256,
            "unit": "iter/sec",
            "range": "stddev: 0.011654040344136798",
            "extra": "mean: 1.7397346293783313 msec\nrounds: 885"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.156089826968731,
            "unit": "iter/sec",
            "range": "stddev: 0.0700821046235451",
            "extra": "mean: 162.44077460000312 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 71223.48160602519,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010429889738111183",
            "extra": "mean: 14.040313355243285 usec\nrounds: 9427"
          }
        ]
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
        "date": 1786679508403,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 389.86356372860917,
            "unit": "iter/sec",
            "range": "stddev: 0.005822869302974397",
            "extra": "mean: 2.564999894927646 msec\nrounds: 276"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 316.9006684465687,
            "unit": "iter/sec",
            "range": "stddev: 0.00005078429445831125",
            "extra": "mean: 3.155562924186781 msec\nrounds: 277"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1419.6271706561988,
            "unit": "iter/sec",
            "range": "stddev: 0.00007221625154961008",
            "extra": "mean: 704.4102991757806 usec\nrounds: 1337"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2645.229069401031,
            "unit": "iter/sec",
            "range": "stddev: 0.0002484195583749263",
            "extra": "mean: 378.0390936904506 usec\nrounds: 1046"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.771922772810901,
            "unit": "iter/sec",
            "range": "stddev: 0.001502497251852325",
            "extra": "mean: 102.3340056250106 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 47332.41498811494,
            "unit": "iter/sec",
            "range": "stddev: 0.000002850691982145087",
            "extra": "mean: 21.12717046554877 usec\nrounds: 8336"
          }
        ]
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
        "date": 1786761965928,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 366.728016401086,
            "unit": "iter/sec",
            "range": "stddev: 0.007511974478935823",
            "extra": "mean: 2.7268164832716573 msec\nrounds: 269"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 308.93200842367025,
            "unit": "iter/sec",
            "range": "stddev: 0.000043290050937113475",
            "extra": "mean: 3.236958206766963 msec\nrounds: 266"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1366.4991370431303,
            "unit": "iter/sec",
            "range": "stddev: 0.000018026007783118774",
            "extra": "mean: 731.7970226924757 usec\nrounds: 1322"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2541.9443834572,
            "unit": "iter/sec",
            "range": "stddev: 0.00025570189289139157",
            "extra": "mean: 393.39963789449195 usec\nrounds: 950"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.429096127799692,
            "unit": "iter/sec",
            "range": "stddev: 0.0012039684197978856",
            "extra": "mean: 106.05470412500217 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 47074.480872655295,
            "unit": "iter/sec",
            "range": "stddev: 0.00000246374620208595",
            "extra": "mean: 21.24293208256879 usec\nrounds: 6876"
          }
        ]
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
        "date": 1786848946505,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 554.5806823157296,
            "unit": "iter/sec",
            "range": "stddev: 0.0036988746345059135",
            "extra": "mean: 1.8031641416436635 msec\nrounds: 353"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 423.0232348138827,
            "unit": "iter/sec",
            "range": "stddev: 0.00004381432982107508",
            "extra": "mean: 2.3639363460495724 msec\nrounds: 367"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 2013.29053697405,
            "unit": "iter/sec",
            "range": "stddev: 0.000016942944830280008",
            "extra": "mean: 496.6992997955413 usec\nrounds: 1958"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1155.5915488795965,
            "unit": "iter/sec",
            "range": "stddev: 0.006365624308243169",
            "extra": "mean: 865.3576611645782 usec\nrounds: 1030"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 5.4146734121268105,
            "unit": "iter/sec",
            "range": "stddev: 0.08679430983932054",
            "extra": "mean: 184.68334539999773 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 69113.50985544646,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017526941091941498",
            "extra": "mean: 14.468951180334178 usec\nrounds: 10590"
          }
        ]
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
        "date": 1786935313582,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 363.41447052388173,
            "unit": "iter/sec",
            "range": "stddev: 0.008556824994659352",
            "extra": "mean: 2.751679091254802 msec\nrounds: 263"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 313.56128409485297,
            "unit": "iter/sec",
            "range": "stddev: 0.0001376510634684155",
            "extra": "mean: 3.1891692333339785 msec\nrounds: 270"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1376.110618130803,
            "unit": "iter/sec",
            "range": "stddev: 0.000049619446768770044",
            "extra": "mean: 726.6857669903884 usec\nrounds: 1339"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2631.097830086474,
            "unit": "iter/sec",
            "range": "stddev: 0.0002510558567339945",
            "extra": "mean: 380.06948603926827 usec\nrounds: 967"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.058042031156914,
            "unit": "iter/sec",
            "range": "stddev: 0.008569324199136212",
            "extra": "mean: 99.4229291250015 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 53890.64251263799,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017715273964190638",
            "extra": "mean: 18.55609718821757 usec\nrounds: 7789"
          }
        ]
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
        "date": 1787021359610,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 366.6048531670321,
            "unit": "iter/sec",
            "range": "stddev: 0.0071801919111085626",
            "extra": "mean: 2.7277325746268315 msec\nrounds: 268"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 304.7204171254465,
            "unit": "iter/sec",
            "range": "stddev: 0.00009582848328033667",
            "extra": "mean: 3.281696741667043 msec\nrounds: 240"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1366.8064744769138,
            "unit": "iter/sec",
            "range": "stddev: 0.000014960713273525602",
            "extra": "mean: 731.6324722435244 usec\nrounds: 1315"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2454.7541065334917,
            "unit": "iter/sec",
            "range": "stddev: 0.00029825575869960573",
            "extra": "mean: 407.3727781281365 usec\nrounds: 951"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.905163672003964,
            "unit": "iter/sec",
            "range": "stddev: 0.002134149355846921",
            "extra": "mean: 112.29439871428733 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46185.97770357885,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026963544316753158",
            "extra": "mean: 21.651593183065 usec\nrounds: 8655"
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
        "date": 1787107957655,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 390.65684278563145,
            "unit": "iter/sec",
            "range": "stddev: 0.005240179180524423",
            "extra": "mean: 2.559791332130175 msec\nrounds: 277"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 304.2829449651241,
            "unit": "iter/sec",
            "range": "stddev: 0.00008509553976298815",
            "extra": "mean: 3.286414886363797 msec\nrounds: 264"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1393.035489457409,
            "unit": "iter/sec",
            "range": "stddev: 0.000018490191750492682",
            "extra": "mean: 717.8568008985203 usec\nrounds: 1336"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2698.5689163126976,
            "unit": "iter/sec",
            "range": "stddev: 0.00023241097744841459",
            "extra": "mean: 370.5667822507909 usec\nrounds: 1093"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.980640065908196,
            "unit": "iter/sec",
            "range": "stddev: 0.0010535515167648351",
            "extra": "mean: 100.1939748749976 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45794.84053346013,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026392439772688273",
            "extra": "mean: 21.836521065497482 usec\nrounds: 8972"
          }
        ]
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
        "date": 1787194170759,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 491.8178803412135,
            "unit": "iter/sec",
            "range": "stddev: 0.005203259078244964",
            "extra": "mean: 2.0332729654038193 msec\nrounds: 318"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 404.8748105434843,
            "unit": "iter/sec",
            "range": "stddev: 0.000023976825876656002",
            "extra": "mean: 2.4698992724631315 msec\nrounds: 345"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1905.9645196838417,
            "unit": "iter/sec",
            "range": "stddev: 0.000016686204753359574",
            "extra": "mean: 524.6687384117089 usec\nrounds: 1812"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2742.6451403435112,
            "unit": "iter/sec",
            "range": "stddev: 0.0006805405821566108",
            "extra": "mean: 364.61151509916147 usec\nrounds: 1093"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.463567334155233,
            "unit": "iter/sec",
            "range": "stddev: 0.019039132934753025",
            "extra": "mean: 87.23288055547427 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 71681.08121300937,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011273979376810416",
            "extra": "mean: 13.95068242662766 usec\nrounds: 9497"
          }
        ]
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
        "date": 1787281072813,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 381.21310150823984,
            "unit": "iter/sec",
            "range": "stddev: 0.006154074659775698",
            "extra": "mean: 2.623204701107014 msec\nrounds: 271"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 312.53207886626393,
            "unit": "iter/sec",
            "range": "stddev: 0.00004951694516503639",
            "extra": "mean: 3.199671546126026 msec\nrounds: 271"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1341.6194738290305,
            "unit": "iter/sec",
            "range": "stddev: 0.00004730690892970091",
            "extra": "mean: 745.3678330607142 usec\nrounds: 1222"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2683.292380621646,
            "unit": "iter/sec",
            "range": "stddev: 0.0002652310741979107",
            "extra": "mean: 372.67649519741383 usec\nrounds: 937"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.599972401999198,
            "unit": "iter/sec",
            "range": "stddev: 0.001357417140013097",
            "extra": "mean: 104.16696612500154 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46563.77580633691,
            "unit": "iter/sec",
            "range": "stddev: 0.000002877196355208651",
            "extra": "mean: 21.47592162970403 usec\nrounds: 8345"
          }
        ]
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
        "date": 1787366817587,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 417.79544676523847,
            "unit": "iter/sec",
            "range": "stddev: 0.003922925577598851",
            "extra": "mean: 2.3935157928178796 msec\nrounds: 362"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 362.9003825603668,
            "unit": "iter/sec",
            "range": "stddev: 0.00003862529844441205",
            "extra": "mean: 2.7555771447379356 msec\nrounds: 304"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1098.6512137503157,
            "unit": "iter/sec",
            "range": "stddev: 0.000022504535030968846",
            "extra": "mean: 910.2069769589899 usec\nrounds: 1085"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1851.771518648658,
            "unit": "iter/sec",
            "range": "stddev: 0.0026551922752756875",
            "extra": "mean: 540.0234261782773 usec\nrounds: 955"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.911528113210707,
            "unit": "iter/sec",
            "range": "stddev: 0.007331825094607561",
            "extra": "mean: 62.8475148888899 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 47642.82295182724,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014098538638387408",
            "extra": "mean: 20.989520310564362 usec\nrounds: 7213"
          }
        ]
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
        "date": 1787453857247,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 347.4532140043988,
            "unit": "iter/sec",
            "range": "stddev: 0.002944446791760653",
            "extra": "mean: 2.878085335504595 msec\nrounds: 307"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 272.53860718821863,
            "unit": "iter/sec",
            "range": "stddev: 0.000037721670270790456",
            "extra": "mean: 3.669204925925916 msec\nrounds: 243"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 805.7785022637189,
            "unit": "iter/sec",
            "range": "stddev: 0.000015848191329529427",
            "extra": "mean: 1.241035839490187 msec\nrounds: 785"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2560.139505659101,
            "unit": "iter/sec",
            "range": "stddev: 0.00026140364906485715",
            "extra": "mean: 390.6037142856997 usec\nrounds: 1015"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.982801833308555,
            "unit": "iter/sec",
            "range": "stddev: 0.001461894836376036",
            "extra": "mean: 71.51642510000329 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30812.213777313686,
            "unit": "iter/sec",
            "range": "stddev: 0.000003680420215200587",
            "extra": "mean: 32.4546625317872 usec\nrounds: 7094"
          }
        ]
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
        "date": 1787540292459,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 350.54841826133895,
            "unit": "iter/sec",
            "range": "stddev: 0.003283639725947241",
            "extra": "mean: 2.8526729772732433 msec\nrounds: 308"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 280.28201559987957,
            "unit": "iter/sec",
            "range": "stddev: 0.00002730608157695378",
            "extra": "mean: 3.5678350530615695 msec\nrounds: 245"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 827.1085818890564,
            "unit": "iter/sec",
            "range": "stddev: 0.000025193311480265165",
            "extra": "mean: 1.2090311017158981 msec\nrounds: 816"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2507.050849054462,
            "unit": "iter/sec",
            "range": "stddev: 0.0002578273609437768",
            "extra": "mean: 398.87503692920774 usec\nrounds: 1029"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.345375541298331,
            "unit": "iter/sec",
            "range": "stddev: 0.0013496949873606193",
            "extra": "mean: 69.70887566666623 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31095.813200444223,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031918699597370096",
            "extra": "mean: 32.15867015774697 usec\nrounds: 7352"
          }
        ]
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
        "date": 1787626295362,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 339.55973158043037,
            "unit": "iter/sec",
            "range": "stddev: 0.0035375717684494046",
            "extra": "mean: 2.9449899590438724 msec\nrounds: 293"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 275.1434929648922,
            "unit": "iter/sec",
            "range": "stddev: 0.00004741138480603511",
            "extra": "mean: 3.634467198276058 msec\nrounds: 232"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 793.4475633275782,
            "unit": "iter/sec",
            "range": "stddev: 0.0002086963837064439",
            "extra": "mean: 1.2603227311029572 msec\nrounds: 807"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2147.550062321028,
            "unit": "iter/sec",
            "range": "stddev: 0.0005043503085542497",
            "extra": "mean: 465.6468864428802 usec\nrounds: 863"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.868375250498154,
            "unit": "iter/sec",
            "range": "stddev: 0.0015035144016804702",
            "extra": "mean: 72.10649999999674 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30634.270236632266,
            "unit": "iter/sec",
            "range": "stddev: 0.000003327217400448296",
            "extra": "mean: 32.64318008150905 usec\nrounds: 6386"
          }
        ]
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
        "date": 1787713235870,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 330.1136392916215,
            "unit": "iter/sec",
            "range": "stddev: 0.0034692787714573382",
            "extra": "mean: 3.029259869861368 msec\nrounds: 292"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 268.43128270626096,
            "unit": "iter/sec",
            "range": "stddev: 0.00004873034350221579",
            "extra": "mean: 3.725348215447304 msec\nrounds: 246"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 791.9542818427224,
            "unit": "iter/sec",
            "range": "stddev: 0.0000784087295305294",
            "extra": "mean: 1.262699151866691 msec\nrounds: 777"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1773.0180546151428,
            "unit": "iter/sec",
            "range": "stddev: 0.000585086875113749",
            "extra": "mean: 564.0100490781879 usec\nrounds: 163"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.881563615032102,
            "unit": "iter/sec",
            "range": "stddev: 0.0036865564838577717",
            "extra": "mean: 77.63032733332567 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31212.907696557766,
            "unit": "iter/sec",
            "range": "stddev: 0.000004165803306994488",
            "extra": "mean: 32.03802765579198 usec\nrounds: 6147"
          }
        ]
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
        "date": 1787832226393,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 341.40657618882506,
            "unit": "iter/sec",
            "range": "stddev: 0.0031187905484468077",
            "extra": "mean: 2.9290589863943346 msec\nrounds: 294"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 275.8607584271894,
            "unit": "iter/sec",
            "range": "stddev: 0.000196458375146567",
            "extra": "mean: 3.625017221374528 msec\nrounds: 262"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 834.0369842413074,
            "unit": "iter/sec",
            "range": "stddev: 0.000025385464648513494",
            "extra": "mean: 1.1989875975460045 msec\nrounds: 815"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2182.4813005675082,
            "unit": "iter/sec",
            "range": "stddev: 0.0003734163599083001",
            "extra": "mean: 458.1940746708671 usec\nrounds: 683"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.269780031796007,
            "unit": "iter/sec",
            "range": "stddev: 0.002362699936211665",
            "extra": "mean: 75.35919944444282 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30081.98539439588,
            "unit": "iter/sec",
            "range": "stddev: 0.000005171643364439095",
            "extra": "mean: 33.242486720517284 usec\nrounds: 6928"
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
        "date": 1787923881726,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 358.0613501342565,
            "unit": "iter/sec",
            "range": "stddev: 0.00004764484260690933",
            "extra": "mean: 2.7928174867939424 msec\nrounds: 265"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 242.18943528200117,
            "unit": "iter/sec",
            "range": "stddev: 0.00006445992553863563",
            "extra": "mean: 4.12899926388456 msec\nrounds: 216"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 720.126084516408,
            "unit": "iter/sec",
            "range": "stddev: 0.00011369028347933396",
            "extra": "mean: 1.3886457128844847 msec\nrounds: 714"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2266.607817065012,
            "unit": "iter/sec",
            "range": "stddev: 0.0003273190213315393",
            "extra": "mean: 441.1879251766109 usec\nrounds: 989"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.913711073327859,
            "unit": "iter/sec",
            "range": "stddev: 0.0015349051017794137",
            "extra": "mean: 77.43707400000706 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28270.876855053804,
            "unit": "iter/sec",
            "range": "stddev: 0.000004203982477288065",
            "extra": "mean: 35.372089982459684 usec\nrounds: 6179"
          }
        ]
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
        "date": 1787991916326,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 360.2678833398801,
            "unit": "iter/sec",
            "range": "stddev: 0.000026716608877719233",
            "extra": "mean: 2.7757123136524235 msec\nrounds: 271"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 247.4774827375826,
            "unit": "iter/sec",
            "range": "stddev: 0.00003745323851677285",
            "extra": "mean: 4.040771665114958 msec\nrounds: 215"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 776.9175883531548,
            "unit": "iter/sec",
            "range": "stddev: 0.000029465678016809584",
            "extra": "mean: 1.28713780585109 msec\nrounds: 752"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2802.764355553523,
            "unit": "iter/sec",
            "range": "stddev: 0.00023322667059963038",
            "extra": "mean: 356.79060853566057 usec\nrounds: 1078"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.814191609204656,
            "unit": "iter/sec",
            "range": "stddev: 0.000822013329018083",
            "extra": "mean: 67.50283960001298 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 34823.39152259053,
            "unit": "iter/sec",
            "range": "stddev: 0.00000232105625310552",
            "extra": "mean: 28.716329922985327 usec\nrounds: 5865"
          }
        ]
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
        "date": 1788074685578,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 349.87468266377545,
            "unit": "iter/sec",
            "range": "stddev: 0.00020487157706069577",
            "extra": "mean: 2.858166222221302 msec\nrounds: 279"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 243.86885930043601,
            "unit": "iter/sec",
            "range": "stddev: 0.00008548596948933762",
            "extra": "mean: 4.100564552885544 msec\nrounds: 208"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 729.7164350705746,
            "unit": "iter/sec",
            "range": "stddev: 0.00002094494518864204",
            "extra": "mean: 1.3703953370644377 msec\nrounds: 715"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2068.529749655723,
            "unit": "iter/sec",
            "range": "stddev: 0.0003752719679327742",
            "extra": "mean: 483.4351549289709 usec\nrounds: 994"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.386517990830725,
            "unit": "iter/sec",
            "range": "stddev: 0.0021963789891332867",
            "extra": "mean: 80.73293888890021 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27421.316510779154,
            "unit": "iter/sec",
            "range": "stddev: 0.000008453300110517399",
            "extra": "mean: 36.46797919446741 usec\nrounds: 6008"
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
        "date": 1788162028970,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 351.16637184211584,
            "unit": "iter/sec",
            "range": "stddev: 0.0002607108041526734",
            "extra": "mean: 2.84765307895028 msec\nrounds: 190"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 243.7411841860617,
            "unit": "iter/sec",
            "range": "stddev: 0.00008856548857216272",
            "extra": "mean: 4.102712487179197 msec\nrounds: 195"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 731.184684835284,
            "unit": "iter/sec",
            "range": "stddev: 0.000052506766136411584",
            "extra": "mean: 1.3676435252815407 msec\nrounds: 712"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2141.995416843694,
            "unit": "iter/sec",
            "range": "stddev: 0.0003352218644812498",
            "extra": "mean: 466.8544069405785 usec\nrounds: 951"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.969870150041013,
            "unit": "iter/sec",
            "range": "stddev: 0.00196257594435174",
            "extra": "mean: 77.1017742222221 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28516.039637875576,
            "unit": "iter/sec",
            "range": "stddev: 0.000005007324669426858",
            "extra": "mean: 35.06798323676686 usec\nrounds: 6741"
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
        "date": 1788245642642,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 354.1107483688788,
            "unit": "iter/sec",
            "range": "stddev: 0.00003634347974259228",
            "extra": "mean: 2.823975280632531 msec\nrounds: 253"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 243.66394690925998,
            "unit": "iter/sec",
            "range": "stddev: 0.00006729993964447544",
            "extra": "mean: 4.104012976414595 msec\nrounds: 212"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 733.1398701128938,
            "unit": "iter/sec",
            "range": "stddev: 0.000021032655123490864",
            "extra": "mean: 1.3639962042250044 msec\nrounds: 710"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2079.777766797242,
            "unit": "iter/sec",
            "range": "stddev: 0.0004316883129045183",
            "extra": "mean: 480.8206030300786 usec\nrounds: 990"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.894846818182513,
            "unit": "iter/sec",
            "range": "stddev: 0.0037291722207033846",
            "extra": "mean: 77.55035899999523 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28335.378496600682,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037880501524219637",
            "extra": "mean: 35.29157022271529 usec\nrounds: 5924"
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
        "date": 1788330642680,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 361.50124198431826,
            "unit": "iter/sec",
            "range": "stddev: 0.00002622976114958394",
            "extra": "mean: 2.7662422250913856 msec\nrounds: 271"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 248.37249955045533,
            "unit": "iter/sec",
            "range": "stddev: 0.00015516055584439772",
            "extra": "mean: 4.026210638496457 msec\nrounds: 213"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 776.6252255220526,
            "unit": "iter/sec",
            "range": "stddev: 0.000024574742949548574",
            "extra": "mean: 1.2876223526319188 msec\nrounds: 760"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2428.042201926822,
            "unit": "iter/sec",
            "range": "stddev: 0.00032712229956001536",
            "extra": "mean: 411.85445590955123 usec\nrounds: 1066"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.840741810621077,
            "unit": "iter/sec",
            "range": "stddev: 0.0012852805447463296",
            "extra": "mean: 67.38207649999879 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 34862.22863638857,
            "unit": "iter/sec",
            "range": "stddev: 0.000002516003236005053",
            "extra": "mean: 28.684339444559143 usec\nrounds: 5618"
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
        "date": 1788417147661,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 357.10736162775765,
            "unit": "iter/sec",
            "range": "stddev: 0.00007868373762767065",
            "extra": "mean: 2.8002783124991475 msec\nrounds: 304"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 243.409205269522,
            "unit": "iter/sec",
            "range": "stddev: 0.000044554786328983935",
            "extra": "mean: 4.1083080604643545 msec\nrounds: 215"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 722.6188139383845,
            "unit": "iter/sec",
            "range": "stddev: 0.00001378599512316169",
            "extra": "mean: 1.3838554722231007 msec\nrounds: 720"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2456.1276645357325,
            "unit": "iter/sec",
            "range": "stddev: 0.0002718843561152079",
            "extra": "mean: 407.14496010899506 usec\nrounds: 1103"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.712852337256244,
            "unit": "iter/sec",
            "range": "stddev: 0.0006407235478569059",
            "extra": "mean: 72.92428850000192 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28387.030312366755,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036652015480409665",
            "extra": "mean: 35.22735520398384 usec\nrounds: 6447"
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
        "date": 1788503888833,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 361.2766286904444,
            "unit": "iter/sec",
            "range": "stddev: 0.000047819978016160256",
            "extra": "mean: 2.7679620561806066 msec\nrounds: 267"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 250.6738156089305,
            "unit": "iter/sec",
            "range": "stddev: 0.00017160995472386036",
            "extra": "mean: 3.9892479299077372 msec\nrounds: 214"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 778.7095447184337,
            "unit": "iter/sec",
            "range": "stddev: 0.000013946609258713775",
            "extra": "mean: 1.284175860925887 msec\nrounds: 755"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2722.0022593777294,
            "unit": "iter/sec",
            "range": "stddev: 0.0002552438935469404",
            "extra": "mean: 367.37662379038863 usec\nrounds: 1034"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.94810608019082,
            "unit": "iter/sec",
            "range": "stddev: 0.0008278286196334247",
            "extra": "mean: 66.89810700000294 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 35333.71180917479,
            "unit": "iter/sec",
            "range": "stddev: 0.000002472035895554771",
            "extra": "mean: 28.30158363776372 usec\nrounds: 5757"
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
        "date": 1788589537859,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 352.29185942104544,
            "unit": "iter/sec",
            "range": "stddev: 0.00004121593902887179",
            "extra": "mean: 2.8385555137248835 msec\nrounds: 255"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 245.75715928461648,
            "unit": "iter/sec",
            "range": "stddev: 0.00006178687159771507",
            "extra": "mean: 4.0690574504968104 msec\nrounds: 202"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 766.6376198466396,
            "unit": "iter/sec",
            "range": "stddev: 0.00002716355318990866",
            "extra": "mean: 1.3043972459896278 msec\nrounds: 748"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2685.5841137546427,
            "unit": "iter/sec",
            "range": "stddev: 0.00027166163115462284",
            "extra": "mean: 372.35847310770953 usec\nrounds: 1004"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.847558123746122,
            "unit": "iter/sec",
            "range": "stddev: 0.0012216367288092867",
            "extra": "mean: 67.35114230000363 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 34681.13554986667,
            "unit": "iter/sec",
            "range": "stddev: 0.000002528456209691196",
            "extra": "mean: 28.83411930275866 usec\nrounds: 5507"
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
        "date": 1788676720512,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 357.9183646595801,
            "unit": "iter/sec",
            "range": "stddev: 0.00005313382401307841",
            "extra": "mean: 2.793933194657699 msec\nrounds: 262"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 247.87362022202413,
            "unit": "iter/sec",
            "range": "stddev: 0.0000718587815628692",
            "extra": "mean: 4.034313934271363 msec\nrounds: 213"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 765.1196678316968,
            "unit": "iter/sec",
            "range": "stddev: 0.00008310169877562148",
            "extra": "mean: 1.306985092716202 msec\nrounds: 755"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2521.974339171343,
            "unit": "iter/sec",
            "range": "stddev: 0.00028630844040848164",
            "extra": "mean: 396.51474024457144 usec\nrounds: 897"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.024172484418571,
            "unit": "iter/sec",
            "range": "stddev: 0.0036220900458656616",
            "extra": "mean: 71.3054550000038 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 34937.604714059926,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024322163738674907",
            "extra": "mean: 28.622454463730605 usec\nrounds: 5567"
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
        "date": 1788763556832,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 356.4700300121031,
            "unit": "iter/sec",
            "range": "stddev: 0.00004303570683624881",
            "extra": "mean: 2.805284921052262 msec\nrounds: 266"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 247.98712494105507,
            "unit": "iter/sec",
            "range": "stddev: 0.00009837325045036374",
            "extra": "mean: 4.032467412321077 msec\nrounds: 211"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 760.8568595513376,
            "unit": "iter/sec",
            "range": "stddev: 0.000019228195373364347",
            "extra": "mean: 1.3143076617455751 msec\nrounds: 745"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2517.8219566093285,
            "unit": "iter/sec",
            "range": "stddev: 0.0002737397995684911",
            "extra": "mean: 397.1686708724506 usec\nrounds: 951"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.499237139886173,
            "unit": "iter/sec",
            "range": "stddev: 0.01234247345815765",
            "extra": "mean: 74.07826009999496 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 34131.99424295617,
            "unit": "iter/sec",
            "range": "stddev: 0.00000489456364866211",
            "extra": "mean: 29.298024395582168 usec\nrounds: 4673"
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
        "date": 1788849555139,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 337.19147153934136,
            "unit": "iter/sec",
            "range": "stddev: 0.0001225078219846691",
            "extra": "mean: 2.965674058821284 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 238.8422705036911,
            "unit": "iter/sec",
            "range": "stddev: 0.00020680879503453625",
            "extra": "mean: 4.18686356435615 msec\nrounds: 202"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 769.7816198044346,
            "unit": "iter/sec",
            "range": "stddev: 0.00008636391180181908",
            "extra": "mean: 1.299069728703126 msec\nrounds: 763"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2152.3920789506365,
            "unit": "iter/sec",
            "range": "stddev: 0.00033274600085072046",
            "extra": "mean: 464.59936820039485 usec\nrounds: 956"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.348805594445631,
            "unit": "iter/sec",
            "range": "stddev: 0.000907623699454532",
            "extra": "mean: 69.69221189999928 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 34821.20602234382,
            "unit": "iter/sec",
            "range": "stddev: 0.000002941642895689573",
            "extra": "mean: 28.7181322599317 usec\nrounds: 5527"
          }
        ]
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
        "date": 1788936213893,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 356.1220866743322,
            "unit": "iter/sec",
            "range": "stddev: 0.00005006733640388823",
            "extra": "mean: 2.808025779413349 msec\nrounds: 272"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 245.7634793781982,
            "unit": "iter/sec",
            "range": "stddev: 0.0000609318488382987",
            "extra": "mean: 4.068952809954034 msec\nrounds: 221"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 734.6900314960862,
            "unit": "iter/sec",
            "range": "stddev: 0.00002510037105398157",
            "extra": "mean: 1.3611182364399985 msec\nrounds: 719"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2291.7619820682926,
            "unit": "iter/sec",
            "range": "stddev: 0.00035757291502610573",
            "extra": "mean: 436.34548780563586 usec\nrounds: 1066"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.597605230519347,
            "unit": "iter/sec",
            "range": "stddev: 0.006112291502654787",
            "extra": "mean: 79.38016644444208 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28242.756254924356,
            "unit": "iter/sec",
            "range": "stddev: 0.00000391831553411773",
            "extra": "mean: 35.40730908038204 usec\nrounds: 6707"
          }
        ]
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
        "date": 1789022580862,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 376.11394103638435,
            "unit": "iter/sec",
            "range": "stddev: 0.00005456738368310303",
            "extra": "mean: 2.658768768965313 msec\nrounds: 290"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 259.28046550354225,
            "unit": "iter/sec",
            "range": "stddev: 0.00006500061851007216",
            "extra": "mean: 3.8568273859657127 msec\nrounds: 228"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 849.6577935244281,
            "unit": "iter/sec",
            "range": "stddev: 0.00001458663666401897",
            "extra": "mean: 1.176944421179195 msec\nrounds: 831"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2912.489431958025,
            "unit": "iter/sec",
            "range": "stddev: 0.0001874015756102792",
            "extra": "mean: 343.34888533062053 usec\nrounds: 968"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.280302273702643,
            "unit": "iter/sec",
            "range": "stddev: 0.0008966303029220282",
            "extra": "mean: 70.02652890909128 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 33285.07566683588,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021821270867988004",
            "extra": "mean: 30.04349486867371 usec\nrounds: 6626"
          }
        ]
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
        "date": 1789109060179,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 475.83707443832435,
            "unit": "iter/sec",
            "range": "stddev: 0.0000693442745005238",
            "extra": "mean: 2.1015596592182204 msec\nrounds: 358"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 324.58988035026823,
            "unit": "iter/sec",
            "range": "stddev: 0.00037122092919890213",
            "extra": "mean: 3.080810772414993 msec\nrounds: 290"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 949.531476338614,
            "unit": "iter/sec",
            "range": "stddev: 0.000042064277185809884",
            "extra": "mean: 1.0531509748955266 msec\nrounds: 956"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 843.2659063147368,
            "unit": "iter/sec",
            "range": "stddev: 0.006525811829679908",
            "extra": "mean: 1.1858655644815843 msec\nrounds: 946"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 4.950066795211243,
            "unit": "iter/sec",
            "range": "stddev: 0.10248213347955021",
            "extra": "mean: 202.01747600000317 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 39372.45774634391,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022555019551506345",
            "extra": "mean: 25.39846525310854 usec\nrounds: 5612"
          }
        ]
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
        "date": 1789194764476,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 356.94960257700944,
            "unit": "iter/sec",
            "range": "stddev: 0.00005448390193957657",
            "extra": "mean: 2.801515936088644 msec\nrounds: 266"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 242.27929496112614,
            "unit": "iter/sec",
            "range": "stddev: 0.00016612689608470806",
            "extra": "mean: 4.12746784722339 msec\nrounds: 216"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 735.6038067903017,
            "unit": "iter/sec",
            "range": "stddev: 0.00002097364581288493",
            "extra": "mean: 1.3594274401098492 msec\nrounds: 718"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2407.1370427470893,
            "unit": "iter/sec",
            "range": "stddev: 0.000294087037232203",
            "extra": "mean: 415.43127052657263 usec\nrounds: 950"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.142054641440135,
            "unit": "iter/sec",
            "range": "stddev: 0.002811302439006852",
            "extra": "mean: 76.0916026666602 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28349.50243604075,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036552713498087023",
            "extra": "mean: 35.27398769188623 usec\nrounds: 6825"
          }
        ]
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
        "date": 1789282316327,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 680.4144599170362,
            "unit": "iter/sec",
            "range": "stddev: 0.000034676436074788134",
            "extra": "mean: 1.4696924579203259 msec\nrounds: 404"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 450.1355282669487,
            "unit": "iter/sec",
            "range": "stddev: 0.00001917112775728117",
            "extra": "mean: 2.2215531483374917 msec\nrounds: 391"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1395.1526109867068,
            "unit": "iter/sec",
            "range": "stddev: 0.000021331859984679023",
            "extra": "mean: 716.7674648100043 usec\nrounds: 1364"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1676.3397719466266,
            "unit": "iter/sec",
            "range": "stddev: 0.0028749194382830814",
            "extra": "mean: 596.5377763714117 usec\nrounds: 1185"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.247606087202627,
            "unit": "iter/sec",
            "range": "stddev: 0.02311352147034241",
            "extra": "mean: 75.4853362499972 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 64291.94032486189,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016048332301904877",
            "extra": "mean: 15.55404915370546 usec\nrounds: 5554"
          }
        ]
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
        "date": 1789369481917,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 345.150867933452,
            "unit": "iter/sec",
            "range": "stddev: 0.00007000374308294113",
            "extra": "mean: 2.897283747212852 msec\nrounds: 269"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 237.8568181420865,
            "unit": "iter/sec",
            "range": "stddev: 0.00008036861123963021",
            "extra": "mean: 4.204209943658788 msec\nrounds: 213"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 723.2373457671423,
            "unit": "iter/sec",
            "range": "stddev: 0.000022551837852337214",
            "extra": "mean: 1.3826719621886971 msec\nrounds: 714"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2384.4160736722315,
            "unit": "iter/sec",
            "range": "stddev: 0.0002593900323416559",
            "extra": "mean: 419.38989215917474 usec\nrounds: 1020"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.131469075982938,
            "unit": "iter/sec",
            "range": "stddev: 0.001453854642449765",
            "extra": "mean: 76.1529417777764 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28642.04194264372,
            "unit": "iter/sec",
            "range": "stddev: 0.000004002477818009648",
            "extra": "mean: 34.91371187859164 usec\nrounds: 6053"
          }
        ]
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
        "date": 1789454761751,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 654.1416721186273,
            "unit": "iter/sec",
            "range": "stddev: 0.000025360141734823904",
            "extra": "mean: 1.5287208300935948 msec\nrounds: 412"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 430.6106581830363,
            "unit": "iter/sec",
            "range": "stddev: 0.0000916533920567804",
            "extra": "mean: 2.3222834386392215 msec\nrounds: 383"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1378.8317673100848,
            "unit": "iter/sec",
            "range": "stddev: 0.000022360544305306975",
            "extra": "mean: 725.251639618708 usec\nrounds: 1368"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1032.9865224758103,
            "unit": "iter/sec",
            "range": "stddev: 0.0107842015841756",
            "extra": "mean: 968.0668413787724 usec\nrounds: 1160"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 4.1736354048313045,
            "unit": "iter/sec",
            "range": "stddev: 0.2133022321604966",
            "extra": "mean: 239.59927089999837 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 63171.62292678457,
            "unit": "iter/sec",
            "range": "stddev: 8.502341801034478e-7",
            "extra": "mean: 15.829892500292296 usec\nrounds: 7721"
          }
        ]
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
        "date": 1789541063822,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 355.3620535853136,
            "unit": "iter/sec",
            "range": "stddev: 0.00003710340639776125",
            "extra": "mean: 2.814031464279359 msec\nrounds: 280"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 238.52830191563382,
            "unit": "iter/sec",
            "range": "stddev: 0.0003572974608269433",
            "extra": "mean: 4.192374623761396 msec\nrounds: 202"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 729.9102431524755,
            "unit": "iter/sec",
            "range": "stddev: 0.00002227485366957924",
            "extra": "mean: 1.3700314653497798 msec\nrounds: 707"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2118.869507008775,
            "unit": "iter/sec",
            "range": "stddev: 0.0003173812994406114",
            "extra": "mean: 471.9497810942156 usec\nrounds: 1005"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.548590197817981,
            "unit": "iter/sec",
            "range": "stddev: 0.002309577029338932",
            "extra": "mean: 79.69022688890466 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28427.42573255205,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036626860537030244",
            "extra": "mean: 35.17729707248542 usec\nrounds: 6352"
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
        "date": 1789627402129,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 354.1366404379595,
            "unit": "iter/sec",
            "range": "stddev: 0.00009146497578878794",
            "extra": "mean: 2.8237688107147108 msec\nrounds: 280"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 244.61955364377923,
            "unit": "iter/sec",
            "range": "stddev: 0.00004942249012567887",
            "extra": "mean: 4.0879806422025595 msec\nrounds: 218"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 731.8638258548407,
            "unit": "iter/sec",
            "range": "stddev: 0.00006367934893556624",
            "extra": "mean: 1.3663744055555247 msec\nrounds: 720"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2057.9013951484026,
            "unit": "iter/sec",
            "range": "stddev: 0.0003622489588410781",
            "extra": "mean: 485.93193160641516 usec\nrounds: 965"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.478130862512216,
            "unit": "iter/sec",
            "range": "stddev: 0.0041267268881543485",
            "extra": "mean: 80.14020777777533 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28600.62338164382,
            "unit": "iter/sec",
            "range": "stddev: 0.000003468905838447002",
            "extra": "mean: 34.96427286412961 usec\nrounds: 6637"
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
        "date": 1789713653963,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 461.0437276766255,
            "unit": "iter/sec",
            "range": "stddev: 0.000036960446859167086",
            "extra": "mean: 2.168991659509999 msec\nrounds: 326"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 311.69001038538266,
            "unit": "iter/sec",
            "range": "stddev: 0.00023439117094497565",
            "extra": "mean: 3.208315848055479 msec\nrounds: 283"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1010.7763156490756,
            "unit": "iter/sec",
            "range": "stddev: 0.000010568064943576707",
            "extra": "mean: 989.3385752295198 usec\nrounds: 977"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 755.4196659225635,
            "unit": "iter/sec",
            "range": "stddev: 0.009543792465266316",
            "extra": "mean: 1.323767496546096 msec\nrounds: 1013"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 3.491001024631049,
            "unit": "iter/sec",
            "range": "stddev: 0.14372265059862271",
            "extra": "mean: 286.45078960000774 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45183.31785923761,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018130661140918492",
            "extra": "mean: 22.132062172046815 usec\nrounds: 6482"
          }
        ]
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
        "date": 1789799915332,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 350.6105211866711,
            "unit": "iter/sec",
            "range": "stddev: 0.00002767226551536744",
            "extra": "mean: 2.852167689136695 msec\nrounds: 267"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 243.59058394102559,
            "unit": "iter/sec",
            "range": "stddev: 0.00005613067922087953",
            "extra": "mean: 4.105248995347475 msec\nrounds: 215"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 738.2532121968694,
            "unit": "iter/sec",
            "range": "stddev: 0.000025679998449857277",
            "extra": "mean: 1.354548796373311 msec\nrounds: 717"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2235.5520086211577,
            "unit": "iter/sec",
            "range": "stddev: 0.00031661358993280723",
            "extra": "mean: 447.3168130929682 usec\nrounds: 1054"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.876041998885118,
            "unit": "iter/sec",
            "range": "stddev: 0.001508594848789592",
            "extra": "mean: 77.66361744444339 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28658.085189464437,
            "unit": "iter/sec",
            "range": "stddev: 0.000003829227763342876",
            "extra": "mean: 34.89416663356244 usec\nrounds: 5041"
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
        "date": 1789887595287,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 544.8442619794877,
            "unit": "iter/sec",
            "range": "stddev: 0.000049436879631090764",
            "extra": "mean: 1.8353868614985032 msec\nrounds: 361"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 365.5172576553527,
            "unit": "iter/sec",
            "range": "stddev: 0.00008240136110302113",
            "extra": "mean: 2.7358489347797166 msec\nrounds: 322"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1085.1981861267325,
            "unit": "iter/sec",
            "range": "stddev: 0.00003685915318406616",
            "extra": "mean: 921.490666667238 usec\nrounds: 1074"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 885.3206630229362,
            "unit": "iter/sec",
            "range": "stddev: 0.010558784374479938",
            "extra": "mean: 1.1295342374428379 msec\nrounds: 1095"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.620066302178552,
            "unit": "iter/sec",
            "range": "stddev: 0.024968087405270505",
            "extra": "mean: 116.008388444445 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46753.75621503031,
            "unit": "iter/sec",
            "range": "stddev: 0.000001885876743296748",
            "extra": "mean: 21.38865582052468 usec\nrounds: 7284"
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
        "date": 1789974504050,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 351.2350825922964,
            "unit": "iter/sec",
            "range": "stddev: 0.00010172425807430677",
            "extra": "mean: 2.8470960036778883 msec\nrounds: 272"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 240.80861734438315,
            "unit": "iter/sec",
            "range": "stddev: 0.00013484861604244781",
            "extra": "mean: 4.152675311323633 msec\nrounds: 212"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 725.3454533143487,
            "unit": "iter/sec",
            "range": "stddev: 0.00016529872675106298",
            "extra": "mean: 1.3786534339336685 msec\nrounds: 719"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2248.231975910607,
            "unit": "iter/sec",
            "range": "stddev: 0.0003119159442510315",
            "extra": "mean: 444.79395841479726 usec\nrounds: 1010"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.440097062396047,
            "unit": "iter/sec",
            "range": "stddev: 0.004259136091659595",
            "extra": "mean: 80.38522488886377 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27909.48011900634,
            "unit": "iter/sec",
            "range": "stddev: 0.00000383585873843999",
            "extra": "mean: 35.83011921884567 usec\nrounds: 5838"
          }
        ]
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
        "date": 1790059833620,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 654.2623108291897,
            "unit": "iter/sec",
            "range": "stddev: 0.000018615503268809507",
            "extra": "mean: 1.5284389509348844 msec\nrounds: 428"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 436.73390792714906,
            "unit": "iter/sec",
            "range": "stddev: 0.000018985716604025145",
            "extra": "mean: 2.289723746768956 msec\nrounds: 387"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1304.6633533555182,
            "unit": "iter/sec",
            "range": "stddev: 0.000011572460811109115",
            "extra": "mean: 766.4812516026132 usec\nrounds: 1248"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3576.6355226104224,
            "unit": "iter/sec",
            "range": "stddev: 0.00036510697277263363",
            "extra": "mean: 279.59236933098117 usec\nrounds: 1389"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 22.234553894036203,
            "unit": "iter/sec",
            "range": "stddev: 0.002398511196370565",
            "extra": "mean: 44.97504221428171 msec\nrounds: 14"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 63084.314528151575,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010110692267992657",
            "extra": "mean: 15.851800998071349 usec\nrounds: 8015"
          }
        ]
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
        "date": 1790145782558,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 347.47284532949504,
            "unit": "iter/sec",
            "range": "stddev: 0.00010238600135830987",
            "extra": "mean: 2.8779227310604334 msec\nrounds: 264"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 236.4393073149241,
            "unit": "iter/sec",
            "range": "stddev: 0.0001186962592485351",
            "extra": "mean: 4.229415199005195 msec\nrounds: 201"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 732.3130060600508,
            "unit": "iter/sec",
            "range": "stddev: 0.000132063648560901",
            "extra": "mean: 1.3655363099177271 msec\nrounds: 726"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2274.8431963438825,
            "unit": "iter/sec",
            "range": "stddev: 0.000556182727425122",
            "extra": "mean: 439.5907382131636 usec\nrounds: 997"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.220496027604657,
            "unit": "iter/sec",
            "range": "stddev: 0.002213613370717475",
            "extra": "mean: 75.64012711111445 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27935.023911076318,
            "unit": "iter/sec",
            "range": "stddev: 0.0000041374054804310686",
            "extra": "mean: 35.797356149872385 usec\nrounds: 5391"
          }
        ]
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
        "date": 1790232561892,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 447.67243628852896,
            "unit": "iter/sec",
            "range": "stddev: 0.00006834261122840416",
            "extra": "mean: 2.2337761249957566 msec\nrounds: 312"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 309.93187065558226,
            "unit": "iter/sec",
            "range": "stddev: 0.00009550211718696046",
            "extra": "mean: 3.226515549642422 msec\nrounds: 282"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1008.0429041465657,
            "unit": "iter/sec",
            "range": "stddev: 0.000012404985005854276",
            "extra": "mean: 992.0212680298811 usec\nrounds: 929"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1637.4843549969778,
            "unit": "iter/sec",
            "range": "stddev: 0.0048882166129320965",
            "extra": "mean: 610.692857582658 usec\nrounds: 976"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.153801876995452,
            "unit": "iter/sec",
            "range": "stddev: 0.03701343586196208",
            "extra": "mean: 76.02364771426957 msec\nrounds: 7"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44938.103703041044,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016073454465422556",
            "extra": "mean: 22.252830395518625 usec\nrounds: 6238"
          }
        ]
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
        "date": 1790318300899,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 515.5644905665672,
            "unit": "iter/sec",
            "range": "stddev: 0.0002521728308211263",
            "extra": "mean: 1.9396215571422966 msec\nrounds: 350"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 358.47883176615807,
            "unit": "iter/sec",
            "range": "stddev: 0.00013085011489031006",
            "extra": "mean: 2.789564993484238 msec\nrounds: 307"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1084.5498964001672,
            "unit": "iter/sec",
            "range": "stddev: 0.00004081216437420251",
            "extra": "mean: 922.0414877353224 usec\nrounds: 1060"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3074.130784417774,
            "unit": "iter/sec",
            "range": "stddev: 0.0005149153417478691",
            "extra": "mean: 325.2952037918567 usec\nrounds: 1055"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.689780480468142,
            "unit": "iter/sec",
            "range": "stddev: 0.006123972268801077",
            "extra": "mean: 63.73575470000219 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44774.65732298444,
            "unit": "iter/sec",
            "range": "stddev: 0.000002865754568865597",
            "extra": "mean: 22.334062610160142 usec\nrounds: 6245"
          }
        ]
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
        "date": 1790404907631,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 357.4963185102808,
            "unit": "iter/sec",
            "range": "stddev: 0.00002667879311027227",
            "extra": "mean: 2.797231602739546 msec\nrounds: 292"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 244.56742976901546,
            "unit": "iter/sec",
            "range": "stddev: 0.00004648600887762277",
            "extra": "mean: 4.088851900453227 msec\nrounds: 221"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 722.0080356213812,
            "unit": "iter/sec",
            "range": "stddev: 0.000013641751125853224",
            "extra": "mean: 1.3850261363633867 msec\nrounds: 704"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2571.2345962354934,
            "unit": "iter/sec",
            "range": "stddev: 0.0002828623189447053",
            "extra": "mean: 388.91822685650124 usec\nrounds: 983"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.900350616049838,
            "unit": "iter/sec",
            "range": "stddev: 0.0008023635114581621",
            "extra": "mean: 71.94063139999969 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28003.769395034833,
            "unit": "iter/sec",
            "range": "stddev: 0.000003403224828327639",
            "extra": "mean: 35.70947845961421 usec\nrounds: 6128"
          }
        ]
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
        "date": 1790492776712,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 351.8530314578542,
            "unit": "iter/sec",
            "range": "stddev: 0.00020843199774769804",
            "extra": "mean: 2.842095734848834 msec\nrounds: 264"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 247.15452631964837,
            "unit": "iter/sec",
            "range": "stddev: 0.0000622617413196313",
            "extra": "mean: 4.046051734883812 msec\nrounds: 215"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 752.1529998390844,
            "unit": "iter/sec",
            "range": "stddev: 0.000024293844573307377",
            "extra": "mean: 1.329516734246809 msec\nrounds: 730"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1085.9401711159378,
            "unit": "iter/sec",
            "range": "stddev: 0.0037227853093864433",
            "extra": "mean: 920.86104428053 usec\nrounds: 1084"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.75523019588252,
            "unit": "iter/sec",
            "range": "stddev: 0.0021714433831817384",
            "extra": "mean: 72.6996193999966 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28272.614606254436,
            "unit": "iter/sec",
            "range": "stddev: 0.000003900319119548618",
            "extra": "mean: 35.36991586829685 usec\nrounds: 6264"
          }
        ]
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
        "date": 1790580910367,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 557.047943815297,
            "unit": "iter/sec",
            "range": "stddev: 0.00003297291840867861",
            "extra": "mean: 1.7951776164020357 msec\nrounds: 378"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 373.6656615143834,
            "unit": "iter/sec",
            "range": "stddev: 0.00003192573718906961",
            "extra": "mean: 2.676189179244418 msec\nrounds: 318"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1104.0833320527297,
            "unit": "iter/sec",
            "range": "stddev: 0.000023572599683811666",
            "extra": "mean: 905.7287352946302 usec\nrounds: 1088"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3458.021856967342,
            "unit": "iter/sec",
            "range": "stddev: 0.0008351818591162192",
            "extra": "mean: 289.18267187501016 usec\nrounds: 1280"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.835039238184926,
            "unit": "iter/sec",
            "range": "stddev: 0.026356177692047535",
            "extra": "mean: 77.9117212999978 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 46840.1524942473,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021243987224675056",
            "extra": "mean: 21.349204619323466 usec\nrounds: 6754"
          }
        ]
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
        "date": 1790667210669,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 350.2036524463293,
            "unit": "iter/sec",
            "range": "stddev: 0.0000933150609673397",
            "extra": "mean: 2.8554813549617553 msec\nrounds: 262"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 232.82497993569774,
            "unit": "iter/sec",
            "range": "stddev: 0.0006196395375088009",
            "extra": "mean: 4.295071775701142 msec\nrounds: 214"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 717.5217880363814,
            "unit": "iter/sec",
            "range": "stddev: 0.000017810574559339075",
            "extra": "mean: 1.3936859014925074 msec\nrounds: 670"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2345.9498734542667,
            "unit": "iter/sec",
            "range": "stddev: 0.00029250129164012754",
            "extra": "mean: 426.26656746401903 usec\nrounds: 1045"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.156233666170824,
            "unit": "iter/sec",
            "range": "stddev: 0.0019011380520013207",
            "extra": "mean: 76.0095955555534 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28304.06290592331,
            "unit": "iter/sec",
            "range": "stddev: 0.000004063606007076739",
            "extra": "mean: 35.33061678543421 usec\nrounds: 6315"
          }
        ]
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
        "date": 1790752919539,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 346.6950580106282,
            "unit": "iter/sec",
            "range": "stddev: 0.00003840889110339281",
            "extra": "mean: 2.884379159420681 msec\nrounds: 276"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 245.07158184076624,
            "unit": "iter/sec",
            "range": "stddev: 0.00005029891044290734",
            "extra": "mean: 4.080440467592623 msec\nrounds: 216"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 775.4558296427917,
            "unit": "iter/sec",
            "range": "stddev: 0.000043516900080622564",
            "extra": "mean: 1.2895641012340355 msec\nrounds: 810"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3133.511657387178,
            "unit": "iter/sec",
            "range": "stddev: 0.0001494858291887513",
            "extra": "mean: 319.13077382128904 usec\nrounds: 1039"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.852678402804221,
            "unit": "iter/sec",
            "range": "stddev: 0.0015101711071560985",
            "extra": "mean: 67.32792381818471 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 33129.56128749115,
            "unit": "iter/sec",
            "range": "stddev: 0.000002443794952101335",
            "extra": "mean: 30.184522859274132 usec\nrounds: 6365"
          }
        ]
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
        "date": 1790841110883,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 358.57021952328165,
            "unit": "iter/sec",
            "range": "stddev: 0.000042538998566777536",
            "extra": "mean: 2.788854025104198 msec\nrounds: 239"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 249.19290653849447,
            "unit": "iter/sec",
            "range": "stddev: 0.00006536023660571898",
            "extra": "mean: 4.012955320000344 msec\nrounds: 200"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 763.7298700631388,
            "unit": "iter/sec",
            "range": "stddev: 0.00006054990871504715",
            "extra": "mean: 1.3093634794162603 msec\nrounds: 753"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2836.491342597281,
            "unit": "iter/sec",
            "range": "stddev: 0.00024199292861098152",
            "extra": "mean: 352.54822920923607 usec\nrounds: 986"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.224310754417367,
            "unit": "iter/sec",
            "range": "stddev: 0.06323870113001613",
            "extra": "mean: 89.09233020000329 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 34790.53279811015,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020948920391488797",
            "extra": "mean: 28.743451725876433 usec\nrounds: 5707"
          }
        ]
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
        "date": 1790926457763,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 618.4991501833673,
            "unit": "iter/sec",
            "range": "stddev: 0.00018661788878335876",
            "extra": "mean: 1.616817096197349 msec\nrounds: 395"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 418.03186944033763,
            "unit": "iter/sec",
            "range": "stddev: 0.00020434912815194982",
            "extra": "mean: 2.3921621127566257 msec\nrounds: 337"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1287.6060323813651,
            "unit": "iter/sec",
            "range": "stddev: 0.00012529427290835037",
            "extra": "mean: 776.6350691527502 usec\nrounds: 1287"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4618.11805146804,
            "unit": "iter/sec",
            "range": "stddev: 0.00035082069785919475",
            "extra": "mean: 216.5384229799221 usec\nrounds: 1175"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 23.7617370704244,
            "unit": "iter/sec",
            "range": "stddev: 0.004469397296031523",
            "extra": "mean: 42.084465333330925 msec\nrounds: 15"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 60273.375538023916,
            "unit": "iter/sec",
            "range": "stddev: 0.000001125274803102766",
            "extra": "mean: 16.591073439534547 usec\nrounds: 7176"
          }
        ]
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
        "date": 1791011122987,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 353.8679340150226,
            "unit": "iter/sec",
            "range": "stddev: 0.000025998330747791914",
            "extra": "mean: 2.8259130140838007 msec\nrounds: 284"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 243.15870412985115,
            "unit": "iter/sec",
            "range": "stddev: 0.00003340504635542358",
            "extra": "mean: 4.112540423253703 msec\nrounds: 215"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 735.2128123603179,
            "unit": "iter/sec",
            "range": "stddev: 0.00002237232575687619",
            "extra": "mean: 1.3601503988887418 msec\nrounds: 717"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2628.515348755386,
            "unit": "iter/sec",
            "range": "stddev: 0.0002368520451439674",
            "extra": "mean: 380.44289924862125 usec\nrounds: 1062"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.797298702505815,
            "unit": "iter/sec",
            "range": "stddev: 0.0007473108516933152",
            "extra": "mean: 72.47795539994968 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29213.82678056777,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036092127786623244",
            "extra": "mean: 34.230366583304736 usec\nrounds: 6416"
          }
        ]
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
        "date": 1791098852631,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 359.4845514103708,
            "unit": "iter/sec",
            "range": "stddev: 0.000041991080425887357",
            "extra": "mean: 2.7817607073146426 msec\nrounds: 287"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 246.1332214055801,
            "unit": "iter/sec",
            "range": "stddev: 0.0003024909887685115",
            "extra": "mean: 4.062840417434723 msec\nrounds: 218"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 729.7100815855177,
            "unit": "iter/sec",
            "range": "stddev: 0.000012855908619006476",
            "extra": "mean: 1.3704072689076667 msec\nrounds: 714"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2197.1926206709054,
            "unit": "iter/sec",
            "range": "stddev: 0.00034485878227918037",
            "extra": "mean: 455.12623271720867 usec\nrounds: 1027"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.792571729985346,
            "unit": "iter/sec",
            "range": "stddev: 0.004109048602408024",
            "extra": "mean: 78.17036488887021 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27981.951844107407,
            "unit": "iter/sec",
            "range": "stddev: 0.000003796621453348404",
            "extra": "mean: 35.73732116941605 usec\nrounds: 6056"
          }
        ]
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
        "date": 1791186136598,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 347.54902669693655,
            "unit": "iter/sec",
            "range": "stddev: 0.00004620580377768458",
            "extra": "mean: 2.877291901818508 msec\nrounds: 275"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 242.7038416695304,
            "unit": "iter/sec",
            "range": "stddev: 0.00004149900108402936",
            "extra": "mean: 4.120247924882939 msec\nrounds: 213"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 722.5779246145934,
            "unit": "iter/sec",
            "range": "stddev: 0.00002071861587640469",
            "extra": "mean: 1.3839337819978066 msec\nrounds: 711"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2439.6615584377005,
            "unit": "iter/sec",
            "range": "stddev: 0.00031103222042140713",
            "extra": "mean: 409.89292000009027 usec\nrounds: 975"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.428349361271518,
            "unit": "iter/sec",
            "range": "stddev: 0.003167909062495619",
            "extra": "mean: 74.46931660000473 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27814.379722948637,
            "unit": "iter/sec",
            "range": "stddev: 0.0000046686119962865525",
            "extra": "mean: 35.9526263019605 usec\nrounds: 6144"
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
        "date": 1791274075416,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 648.8171463039196,
            "unit": "iter/sec",
            "range": "stddev: 0.0001324266698685571",
            "extra": "mean: 1.5412662962078671 msec\nrounds: 422"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 441.69511355347817,
            "unit": "iter/sec",
            "range": "stddev: 0.000030046820104400975",
            "extra": "mean: 2.2640051232509846 msec\nrounds: 357"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1257.526034477424,
            "unit": "iter/sec",
            "range": "stddev: 0.00005057872557722318",
            "extra": "mean: 795.2121646654884 usec\nrounds: 1166"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2767.6673868986472,
            "unit": "iter/sec",
            "range": "stddev: 0.00048252336265256293",
            "extra": "mean: 361.3150932564066 usec\nrounds: 1008"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 17.043074155746595,
            "unit": "iter/sec",
            "range": "stddev: 0.0005394041041327424",
            "extra": "mean: 58.67486058334256 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 54412.20334548854,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018355028302145146",
            "extra": "mean: 18.37823022255747 usec\nrounds: 7180"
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
        "date": 1791359168890,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 321.9671929868902,
            "unit": "iter/sec",
            "range": "stddev: 0.000057570546635040915",
            "extra": "mean: 3.105906507812173 msec\nrounds: 256"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 235.03549128692228,
            "unit": "iter/sec",
            "range": "stddev: 0.00008697130769608618",
            "extra": "mean: 4.254676578947978 msec\nrounds: 209"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 724.0869495688481,
            "unit": "iter/sec",
            "range": "stddev: 0.000019101627813697397",
            "extra": "mean: 1.3810496109554828 msec\nrounds: 712"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2389.6468240814434,
            "unit": "iter/sec",
            "range": "stddev: 0.0002816695180395704",
            "extra": "mean: 418.47188041454206 usec\nrounds: 1062"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.374419496530745,
            "unit": "iter/sec",
            "range": "stddev: 0.0015828139633694961",
            "extra": "mean: 74.7696002999902 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 26263.72621212843,
            "unit": "iter/sec",
            "range": "stddev: 0.000007225998679898435",
            "extra": "mean: 38.07532837964958 usec\nrounds: 5585"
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
        "date": 1791446587260,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 334.7293779918738,
            "unit": "iter/sec",
            "range": "stddev: 0.00006447899391187602",
            "extra": "mean: 2.9874880000054165 msec\nrounds: 270"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 226.48105953594828,
            "unit": "iter/sec",
            "range": "stddev: 0.00012423771864472305",
            "extra": "mean: 4.415380262035884 msec\nrounds: 187"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 726.0373990020189,
            "unit": "iter/sec",
            "range": "stddev: 0.00008875079326097565",
            "extra": "mean: 1.3773395163590179 msec\nrounds: 703"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2297.1538625524495,
            "unit": "iter/sec",
            "range": "stddev: 0.0003536766117778136",
            "extra": "mean: 435.3212974984899 usec\nrounds: 800"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.12651112943227,
            "unit": "iter/sec",
            "range": "stddev: 0.0026031374591011414",
            "extra": "mean: 76.18170511110141 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 23624.165276456974,
            "unit": "iter/sec",
            "range": "stddev: 0.000012584765424123528",
            "extra": "mean: 42.32953792431199 usec\nrounds: 5445"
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
        "date": 1791532895136,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 462.45214932030007,
            "unit": "iter/sec",
            "range": "stddev: 0.00007314710069202795",
            "extra": "mean: 2.162385884614816 msec\nrounds: 364"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 318.2194098812481,
            "unit": "iter/sec",
            "range": "stddev: 0.00003789826445310995",
            "extra": "mean: 3.1424858727919083 msec\nrounds: 283"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 992.9191788087103,
            "unit": "iter/sec",
            "range": "stddev: 0.000026383209736398437",
            "extra": "mean: 1.0071313167701978 msec\nrounds: 966"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2415.5591666704313,
            "unit": "iter/sec",
            "range": "stddev: 0.0016419724573404064",
            "extra": "mean: 413.982821782165 usec\nrounds: 1010"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.616993046056038,
            "unit": "iter/sec",
            "range": "stddev: 0.039603585217945846",
            "extra": "mean: 94.18862720000334 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44542.14990990321,
            "unit": "iter/sec",
            "range": "stddev: 0.000001716708642081384",
            "extra": "mean: 22.450645108570896 usec\nrounds: 6092"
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
        "date": 1791618428805,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 354.0465609670803,
            "unit": "iter/sec",
            "range": "stddev: 0.00018536868200130647",
            "extra": "mean: 2.824487257462674 msec\nrounds: 268"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 245.31473220204774,
            "unit": "iter/sec",
            "range": "stddev: 0.00006474476059251913",
            "extra": "mean: 4.076396028169941 msec\nrounds: 213"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 722.482027246849,
            "unit": "iter/sec",
            "range": "stddev: 0.000021312985386989966",
            "extra": "mean: 1.3841174759885506 msec\nrounds: 708"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2453.294435522945,
            "unit": "iter/sec",
            "range": "stddev: 0.0003930049010904787",
            "extra": "mean: 407.61515842546623 usec\nrounds: 991"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.447973441878798,
            "unit": "iter/sec",
            "range": "stddev: 0.002544126855045998",
            "extra": "mean: 74.36064655555204 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28394.797658185744,
            "unit": "iter/sec",
            "range": "stddev: 0.000004446388002932187",
            "extra": "mean: 35.21771882433953 usec\nrounds: 6295"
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
        "date": 1791705113633,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 356.6410926225438,
            "unit": "iter/sec",
            "range": "stddev: 0.00004849336595512168",
            "extra": "mean: 2.80393936841811 msec\nrounds: 19"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 245.21083592694993,
            "unit": "iter/sec",
            "range": "stddev: 0.000041076534956227636",
            "extra": "mean: 4.078123204546749 msec\nrounds: 220"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 728.026787756065,
            "unit": "iter/sec",
            "range": "stddev: 0.000021541660274764205",
            "extra": "mean: 1.3735758310243158 msec\nrounds: 722"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2628.7145832191577,
            "unit": "iter/sec",
            "range": "stddev: 0.00024811547937497616",
            "extra": "mean: 380.4140648755359 usec\nrounds: 1079"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.016115800028887,
            "unit": "iter/sec",
            "range": "stddev: 0.0017963538318029513",
            "extra": "mean: 71.34644249999269 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28240.21900427173,
            "unit": "iter/sec",
            "range": "stddev: 0.000004452048337059777",
            "extra": "mean: 35.4104902603176 usec\nrounds: 6468"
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
        "date": 1791791914470,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 356.00658050409885,
            "unit": "iter/sec",
            "range": "stddev: 0.000062935724360921",
            "extra": "mean: 2.8089368420775203 msec\nrounds: 19"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 244.39218440053318,
            "unit": "iter/sec",
            "range": "stddev: 0.00004937099042915065",
            "extra": "mean: 4.091783877839173 msec\nrounds: 221"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 724.6458592897793,
            "unit": "iter/sec",
            "range": "stddev: 0.000026662647116890272",
            "extra": "mean: 1.3799844257443126 msec\nrounds: 707"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2276.7623579713986,
            "unit": "iter/sec",
            "range": "stddev: 0.00035856297008498493",
            "extra": "mean: 439.22019199711417 usec\nrounds: 724"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.499137195898951,
            "unit": "iter/sec",
            "range": "stddev: 0.001275193238258881",
            "extra": "mean: 74.07880855554241 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28398.831385058922,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037957588271512733",
            "extra": "mean: 35.212716553052104 usec\nrounds: 6488"
          }
        ]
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
        "date": 1791879773569,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 353.35811278802066,
            "unit": "iter/sec",
            "range": "stddev: 0.000057669068161806656",
            "extra": "mean: 2.8299902105258847 msec\nrounds: 19"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 239.31520655197733,
            "unit": "iter/sec",
            "range": "stddev: 0.00007426385122385138",
            "extra": "mean: 4.1785894611874905 msec\nrounds: 219"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 730.2174286287812,
            "unit": "iter/sec",
            "range": "stddev: 0.000018692079546453503",
            "extra": "mean: 1.3694551249999916 msec\nrounds: 720"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2446.423706904089,
            "unit": "iter/sec",
            "range": "stddev: 0.0003020883807453389",
            "extra": "mean: 408.7599368735207 usec\nrounds: 998"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.24501231430702,
            "unit": "iter/sec",
            "range": "stddev: 0.001710473844647833",
            "extra": "mean: 75.50011855555756 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28123.962683962727,
            "unit": "iter/sec",
            "range": "stddev: 0.000003913653077163698",
            "extra": "mean: 35.55686697629688 usec\nrounds: 6029"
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
        "date": 1791960168918,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 442.30424875320335,
            "unit": "iter/sec",
            "range": "stddev: 0.00006240338027524564",
            "extra": "mean: 2.2608871671906083 msec\nrounds: 317"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 299.0205022208689,
            "unit": "iter/sec",
            "range": "stddev: 0.00007826079454162253",
            "extra": "mean: 3.3442522923105744 msec\nrounds: 260"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 934.3932252862039,
            "unit": "iter/sec",
            "range": "stddev: 0.000022378376098151908",
            "extra": "mean: 1.0702132388574424 msec\nrounds: 875"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1966.6653501122912,
            "unit": "iter/sec",
            "range": "stddev: 0.00015894929101405067",
            "extra": "mean: 508.47491666180156 usec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.465466631415163,
            "unit": "iter/sec",
            "range": "stddev: 0.011702428102190222",
            "extra": "mean: 64.66018929999109 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41461.70974204838,
            "unit": "iter/sec",
            "range": "stddev: 0.000001947702334472385",
            "extra": "mean: 24.118638768672156 usec\nrounds: 5974"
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
        "date": 1792045531453,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 327.8972284099269,
            "unit": "iter/sec",
            "range": "stddev: 0.0000706126503202283",
            "extra": "mean: 3.049736055560162 msec\nrounds: 18"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 231.42132108411604,
            "unit": "iter/sec",
            "range": "stddev: 0.000056558218173881125",
            "extra": "mean: 4.321123029267145 msec\nrounds: 205"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 680.8987772276554,
            "unit": "iter/sec",
            "range": "stddev: 0.000017446920820493642",
            "extra": "mean: 1.4686470786033656 msec\nrounds: 687"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2532.818900500096,
            "unit": "iter/sec",
            "range": "stddev: 0.0002444183989409914",
            "extra": "mean: 394.8170158563463 usec\nrounds: 1009"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.493333886237371,
            "unit": "iter/sec",
            "range": "stddev: 0.0012995356027459572",
            "extra": "mean: 74.11066889999347 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28146.478218168853,
            "unit": "iter/sec",
            "range": "stddev: 0.000003929616523844332",
            "extra": "mean: 35.52842356506575 usec\nrounds: 6620"
          }
        ]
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
        "date": 1792131727760,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 315.53813302877774,
            "unit": "iter/sec",
            "range": "stddev: 0.00011608017367845595",
            "extra": "mean: 3.1691890625111796 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 225.57191850842622,
            "unit": "iter/sec",
            "range": "stddev: 0.00038914785572683033",
            "extra": "mean: 4.4331759317046595 msec\nrounds: 205"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 723.6274109976692,
            "unit": "iter/sec",
            "range": "stddev: 0.00004818415936027982",
            "extra": "mean: 1.3819266445715404 msec\nrounds: 709"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2273.1421663018973,
            "unit": "iter/sec",
            "range": "stddev: 0.0003300131263292359",
            "extra": "mean: 439.9196912645671 usec\nrounds: 664"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.74829463937867,
            "unit": "iter/sec",
            "range": "stddev: 0.0029157540618443677",
            "extra": "mean: 78.44186444444607 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27309.30866354645,
            "unit": "iter/sec",
            "range": "stddev: 0.000004577824150203592",
            "extra": "mean: 36.617550898856685 usec\nrounds: 5226"
          }
        ]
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
        "date": 1792217215885,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 466.6321606367958,
            "unit": "iter/sec",
            "range": "stddev: 0.00003254491660591284",
            "extra": "mean: 2.1430156006292767 msec\nrounds: 318"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 316.5026916281562,
            "unit": "iter/sec",
            "range": "stddev: 0.000198849471550535",
            "extra": "mean: 3.15953079215785 msec\nrounds: 255"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 991.9701711698002,
            "unit": "iter/sec",
            "range": "stddev: 0.00010411401943781892",
            "extra": "mean: 1.008094828920844 msec\nrounds: 982"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1543.2090400250127,
            "unit": "iter/sec",
            "range": "stddev: 0.004947760270788439",
            "extra": "mean: 648.0003512575274 usec\nrounds: 1153"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.62228723218589,
            "unit": "iter/sec",
            "range": "stddev: 0.10489492748000119",
            "extra": "mean: 151.00522899999902 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45606.41906606286,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017171554645645564",
            "extra": "mean: 21.92673795659021 usec\nrounds: 6705"
          }
        ]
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
        "date": 1792305352569,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 362.00567019609264,
            "unit": "iter/sec",
            "range": "stddev: 0.00003907073479768515",
            "extra": "mean: 2.7623876704978576 msec\nrounds: 261"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 248.18428432488062,
            "unit": "iter/sec",
            "range": "stddev: 0.00008417356976852074",
            "extra": "mean: 4.029263991151713 msec\nrounds: 226"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 758.4767250588372,
            "unit": "iter/sec",
            "range": "stddev: 0.000023907333831588766",
            "extra": "mean: 1.3184320190213181 msec\nrounds: 736"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2633.7990037512677,
            "unit": "iter/sec",
            "range": "stddev: 0.0002291195216228755",
            "extra": "mean: 379.67969407525777 usec\nrounds: 1131"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.782572316783686,
            "unit": "iter/sec",
            "range": "stddev: 0.0015859085612765355",
            "extra": "mean: 72.55539655556555 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28848.779333387465,
            "unit": "iter/sec",
            "range": "stddev: 0.000003751120565968888",
            "extra": "mean: 34.66351170160857 usec\nrounds: 6623"
          }
        ]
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
        "date": 1792392319496,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 337.7707130934731,
            "unit": "iter/sec",
            "range": "stddev: 0.000055978252510539074",
            "extra": "mean: 2.960588237036598 msec\nrounds: 270"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 236.3886637010486,
            "unit": "iter/sec",
            "range": "stddev: 0.0002612818439553202",
            "extra": "mean: 4.230321303667338 msec\nrounds: 191"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 715.7804215819411,
            "unit": "iter/sec",
            "range": "stddev: 0.000044681324432980956",
            "extra": "mean: 1.397076491404874 msec\nrounds: 698"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2506.3576757471355,
            "unit": "iter/sec",
            "range": "stddev: 0.00025868839160009987",
            "extra": "mean: 398.98535220113945 usec\nrounds: 954"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.764041618369353,
            "unit": "iter/sec",
            "range": "stddev: 0.0016474784743394611",
            "extra": "mean: 72.65307877777774 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27774.757287924145,
            "unit": "iter/sec",
            "range": "stddev: 0.0000041178236251252485",
            "extra": "mean: 36.00391498055603 usec\nrounds: 5881"
          }
        ]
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
        "date": 1792477979938,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 357.05391223754896,
            "unit": "iter/sec",
            "range": "stddev: 0.00009505615917083686",
            "extra": "mean: 2.800697501767456 msec\nrounds: 281"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 248.23037652830845,
            "unit": "iter/sec",
            "range": "stddev: 0.00004072325086542114",
            "extra": "mean: 4.028515824637437 msec\nrounds: 211"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 732.4206406176683,
            "unit": "iter/sec",
            "range": "stddev: 0.00001677273546374475",
            "extra": "mean: 1.3653356343926566 msec\nrounds: 692"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2479.0017870071556,
            "unit": "iter/sec",
            "range": "stddev: 0.00030056495833801936",
            "extra": "mean: 403.38817230433625 usec\nrounds: 1004"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.464990527764874,
            "unit": "iter/sec",
            "range": "stddev: 0.0013901721839038369",
            "extra": "mean: 74.26666940002633 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28351.880819898925,
            "unit": "iter/sec",
            "range": "stddev: 0.000005614772659728969",
            "extra": "mean: 35.27102862601427 usec\nrounds: 5729"
          }
        ]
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
        "date": 1792564473722,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 445.6445092768801,
            "unit": "iter/sec",
            "range": "stddev: 0.00012981173621623546",
            "extra": "mean: 2.2439410318835487 msec\nrounds: 345"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 302.7561036162634,
            "unit": "iter/sec",
            "range": "stddev: 0.00008340035463665554",
            "extra": "mean: 3.3029887360007706 msec\nrounds: 250"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 997.3356199693261,
            "unit": "iter/sec",
            "range": "stddev: 0.000014101135679455265",
            "extra": "mean: 1.0026714979163742 msec\nrounds: 960"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1025.0809690331628,
            "unit": "iter/sec",
            "range": "stddev: 0.007101314075447156",
            "extra": "mean: 975.5326946935531 usec\nrounds: 999"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 3.149242290446781,
            "unit": "iter/sec",
            "range": "stddev: 0.21490212676012907",
            "extra": "mean: 317.53669860000855 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44056.61706592929,
            "unit": "iter/sec",
            "range": "stddev: 0.000002651612974467771",
            "extra": "mean: 22.698065956892073 usec\nrounds: 6201"
          }
        ]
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
        "date": 1792651189967,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 342.1341366595868,
            "unit": "iter/sec",
            "range": "stddev: 0.00005567607647410215",
            "extra": "mean: 2.922830237764231 msec\nrounds: 286"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 235.53713041662567,
            "unit": "iter/sec",
            "range": "stddev: 0.00010351488502151733",
            "extra": "mean: 4.245615110582216 msec\nrounds: 208"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 732.9417048710094,
            "unit": "iter/sec",
            "range": "stddev: 0.000030117619869237384",
            "extra": "mean: 1.364364987493774 msec\nrounds: 720"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2452.743301416267,
            "unit": "iter/sec",
            "range": "stddev: 0.00032849963476817563",
            "extra": "mean: 407.7067499980852 usec\nrounds: 852"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.208515057680883,
            "unit": "iter/sec",
            "range": "stddev: 0.00100665964111322",
            "extra": "mean: 75.70873755551271 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28343.900717984397,
            "unit": "iter/sec",
            "range": "stddev: 0.000004401963367141206",
            "extra": "mean: 35.28095903064934 usec\nrounds: 5907"
          }
        ]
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
        "date": 1792737184533,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 651.6146126205427,
            "unit": "iter/sec",
            "range": "stddev: 0.00003535753642246966",
            "extra": "mean: 1.534649439456837 msec\nrounds: 446"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 430.0874820285927,
            "unit": "iter/sec",
            "range": "stddev: 0.00004339986199349917",
            "extra": "mean: 2.3251083600092293 msec\nrounds: 375"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1318.0033396288295,
            "unit": "iter/sec",
            "range": "stddev: 0.000012276103565250331",
            "extra": "mean: 758.7234189267044 usec\nrounds: 1289"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4641.416402707849,
            "unit": "iter/sec",
            "range": "stddev: 0.00032841128085308414",
            "extra": "mean: 215.45147283415253 usec\nrounds: 1491"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 25.399989471844783,
            "unit": "iter/sec",
            "range": "stddev: 0.0009801101680767673",
            "extra": "mean: 39.370095058837464 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 61627.01528647531,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011115004557693534",
            "extra": "mean: 16.226649876705295 usec\nrounds: 7326"
          }
        ]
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
        "date": 1792823270180,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 457.24154980902887,
            "unit": "iter/sec",
            "range": "stddev: 0.00005042852481110566",
            "extra": "mean: 2.1870278421059046 msec\nrounds: 19"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 319.19347142656665,
            "unit": "iter/sec",
            "range": "stddev: 0.00005124806217602848",
            "extra": "mean: 3.1328961570884104 msec\nrounds: 261"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1000.6516414382754,
            "unit": "iter/sec",
            "range": "stddev: 0.000016103078829773108",
            "extra": "mean: 999.3487829217582 usec\nrounds: 972"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 526.547786158646,
            "unit": "iter/sec",
            "range": "stddev: 0.011626030347019409",
            "extra": "mean: 1.8991628609728983 msec\nrounds: 1007"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 17.18115783807386,
            "unit": "iter/sec",
            "range": "stddev: 0.009250108844578268",
            "extra": "mean: 58.20329511111152 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 43921.29711598455,
            "unit": "iter/sec",
            "range": "stddev: 0.000002625260832037795",
            "extra": "mean: 22.767997888570186 usec\nrounds: 7104"
          }
        ]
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
        "date": 1792910789736,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 347.3947602793567,
            "unit": "iter/sec",
            "range": "stddev: 0.00005453514975621855",
            "extra": "mean: 2.87856961111288 msec\nrounds: 18"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 242.0316311870064,
            "unit": "iter/sec",
            "range": "stddev: 0.00004184160872174946",
            "extra": "mean: 4.131691362387866 msec\nrounds: 218"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 705.4047271052543,
            "unit": "iter/sec",
            "range": "stddev: 0.00003760024213907671",
            "extra": "mean: 1.417625884226303 msec\nrounds: 691"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2295.835011604919,
            "unit": "iter/sec",
            "range": "stddev: 0.0003094226428608656",
            "extra": "mean: 435.5713694343146 usec\nrounds: 988"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.72519863557882,
            "unit": "iter/sec",
            "range": "stddev: 0.006350674588711703",
            "extra": "mean: 78.58423499999958 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28983.091003263253,
            "unit": "iter/sec",
            "range": "stddev: 0.00000382331160127675",
            "extra": "mean: 34.50287617312482 usec\nrounds: 5435"
          }
        ]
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
        "date": 1792997744727,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 460.111588265654,
            "unit": "iter/sec",
            "range": "stddev: 0.000044347763310984916",
            "extra": "mean: 2.1733858166220132 msec\nrounds: 349"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 286.0052828336673,
            "unit": "iter/sec",
            "range": "stddev: 0.0000674741311976726",
            "extra": "mean: 3.4964389122195767 msec\nrounds: 262"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 937.2335039767557,
            "unit": "iter/sec",
            "range": "stddev: 0.000025577807047847726",
            "extra": "mean: 1.066969966136423 msec\nrounds: 945"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2404.0681725406957,
            "unit": "iter/sec",
            "range": "stddev: 0.0007359844288958069",
            "extra": "mean: 415.9615818810863 usec\nrounds: 861"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.667047587309145,
            "unit": "iter/sec",
            "range": "stddev: 0.006423011407134633",
            "extra": "mean: 78.94499433331879 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 39090.26732830907,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026331795678671023",
            "extra": "mean: 25.581815330175615 usec\nrounds: 6249"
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
        "date": 1793083630374,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 336.7045730399928,
            "unit": "iter/sec",
            "range": "stddev: 0.0004457471894035203",
            "extra": "mean: 2.969962632141687 msec\nrounds: 280"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 233.99758120036498,
            "unit": "iter/sec",
            "range": "stddev: 0.0006478594222636006",
            "extra": "mean: 4.27354844810866 msec\nrounds: 212"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 730.4430030361239,
            "unit": "iter/sec",
            "range": "stddev: 0.000025922288104955305",
            "extra": "mean: 1.3690322117447202 msec\nrounds: 647"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2380.890634954366,
            "unit": "iter/sec",
            "range": "stddev: 0.0002922006966499814",
            "extra": "mean: 420.0108922765228 usec\nrounds: 984"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.18149746067475,
            "unit": "iter/sec",
            "range": "stddev: 0.0023443859517584924",
            "extra": "mean: 75.86391477776841 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28288.534979628665,
            "unit": "iter/sec",
            "range": "stddev: 0.000003649731719007642",
            "extra": "mean: 35.350010197421916 usec\nrounds: 5688"
          }
        ]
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
        "date": 1793172175441,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 646.812514757383,
            "unit": "iter/sec",
            "range": "stddev: 0.000059164279809151047",
            "extra": "mean: 1.5460430606774767 msec\nrounds: 412"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 437.89034040923804,
            "unit": "iter/sec",
            "range": "stddev: 0.00008002502834356234",
            "extra": "mean: 2.2836767741106883 msec\nrounds: 394"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1357.0940396101605,
            "unit": "iter/sec",
            "range": "stddev: 0.000023676375960745976",
            "extra": "mean: 736.8686110265877 usec\nrounds: 1306"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4745.4264076879645,
            "unit": "iter/sec",
            "range": "stddev: 0.0002968852617868455",
            "extra": "mean: 210.7292188495266 usec\nrounds: 1284"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 24.997366332167267,
            "unit": "iter/sec",
            "range": "stddev: 0.001087810383466849",
            "extra": "mean: 40.004214312496345 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 59391.02676355966,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012755589293250513",
            "extra": "mean: 16.837560394116075 usec\nrounds: 7211"
          }
        ]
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
        "date": 1793259750158,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 363.49668123359737,
            "unit": "iter/sec",
            "range": "stddev: 0.0001655466967715043",
            "extra": "mean: 2.7510567540982866 msec\nrounds: 305"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 248.5433642457264,
            "unit": "iter/sec",
            "range": "stddev: 0.00003567476745739074",
            "extra": "mean: 4.023442762331542 msec\nrounds: 223"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 756.8500746015211,
            "unit": "iter/sec",
            "range": "stddev: 0.000022244864189807923",
            "extra": "mean: 1.321265642375072 msec\nrounds: 741"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2448.513959283652,
            "unit": "iter/sec",
            "range": "stddev: 0.00026590861244929373",
            "extra": "mean: 408.4109858587714 usec\nrounds: 990"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.761254287467334,
            "unit": "iter/sec",
            "range": "stddev: 0.0015070727517482682",
            "extra": "mean: 72.66779459999668 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29152.61670046248,
            "unit": "iter/sec",
            "range": "stddev: 0.000003242413287357367",
            "extra": "mean: 34.30223812410417 usec\nrounds: 6610"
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
        "date": 1793346362405,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 441.3401639570259,
            "unit": "iter/sec",
            "range": "stddev: 0.00003627748803714871",
            "extra": "mean: 2.2658259584490748 msec\nrounds: 361"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 305.3115564636591,
            "unit": "iter/sec",
            "range": "stddev: 0.00004331238262964997",
            "extra": "mean: 3.2753427730765536 msec\nrounds: 260"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 923.027008694525,
            "unit": "iter/sec",
            "range": "stddev: 0.000015003923489592735",
            "extra": "mean: 1.0833919165749453 msec\nrounds: 911"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2319.828460542087,
            "unit": "iter/sec",
            "range": "stddev: 0.000584465875896337",
            "extra": "mean: 431.06635555558466 usec\nrounds: 720"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.526630572710985,
            "unit": "iter/sec",
            "range": "stddev: 0.002907997361376572",
            "extra": "mean: 79.82992666667126 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 38360.18051550792,
            "unit": "iter/sec",
            "range": "stddev: 0.000002667904915914405",
            "extra": "mean: 26.068699014482707 usec\nrounds: 5987"
          }
        ]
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
        "date": 1793368513218,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 345.83378169479994,
            "unit": "iter/sec",
            "range": "stddev: 0.000042475243992236824",
            "extra": "mean: 2.891562516245174 msec\nrounds: 277"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 240.02896463167633,
            "unit": "iter/sec",
            "range": "stddev: 0.00006838301075113617",
            "extra": "mean: 4.166163869158444 msec\nrounds: 214"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 731.7041900089906,
            "unit": "iter/sec",
            "range": "stddev: 0.00003907479255604172",
            "extra": "mean: 1.366672507352613 msec\nrounds: 680"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2500.1713271854524,
            "unit": "iter/sec",
            "range": "stddev: 0.00037178108977781155",
            "extra": "mean: 399.9725895287912 usec\nrounds: 955"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.90829476555066,
            "unit": "iter/sec",
            "range": "stddev: 0.0018486590923545733",
            "extra": "mean: 71.89954030000081 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28619.625686359253,
            "unit": "iter/sec",
            "range": "stddev: 0.000004166122219795517",
            "extra": "mean: 34.94105796347372 usec\nrounds: 5676"
          }
        ]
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
        "date": 1793431675559,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 463.08905243134507,
            "unit": "iter/sec",
            "range": "stddev: 0.000024006299626387876",
            "extra": "mean: 2.1594118771534863 msec\nrounds: 350"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 319.4203915975171,
            "unit": "iter/sec",
            "range": "stddev: 0.0000481318393486843",
            "extra": "mean: 3.130670509164115 msec\nrounds: 273"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 990.9871150620926,
            "unit": "iter/sec",
            "range": "stddev: 0.00004143263111792381",
            "extra": "mean: 1.0090948558270032 msec\nrounds: 978"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2811.4163071643625,
            "unit": "iter/sec",
            "range": "stddev: 0.000834264023942692",
            "extra": "mean: 355.69260854455786 usec\nrounds: 1147"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.329226083383947,
            "unit": "iter/sec",
            "range": "stddev: 0.024218191700150753",
            "extra": "mean: 75.02311039997949 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44926.66341989877,
            "unit": "iter/sec",
            "range": "stddev: 0.000002094179626995452",
            "extra": "mean: 22.258496934296783 usec\nrounds: 7339"
          }
        ]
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
        "date": 1793520058646,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 354.27898689366873,
            "unit": "iter/sec",
            "range": "stddev: 0.000026603602195603837",
            "extra": "mean: 2.8226342430524514 msec\nrounds: 288"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 241.67924576234773,
            "unit": "iter/sec",
            "range": "stddev: 0.0003684876745834794",
            "extra": "mean: 4.137715660464025 msec\nrounds: 215"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 731.6765038784622,
            "unit": "iter/sec",
            "range": "stddev: 0.0000209662994163811",
            "extra": "mean: 1.3667242212907094 msec\nrounds: 714"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2325.9901320619665,
            "unit": "iter/sec",
            "range": "stddev: 0.0005120756502387461",
            "extra": "mean: 429.92443786230086 usec\nrounds: 1030"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.209419642429863,
            "unit": "iter/sec",
            "range": "stddev: 0.003315604704029275",
            "extra": "mean: 75.70355300000529 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27475.30427162206,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036197139475302326",
            "extra": "mean: 36.396321224105705 usec\nrounds: 6167"
          }
        ]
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
        "date": 1793606750220,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 644.7371748425043,
            "unit": "iter/sec",
            "range": "stddev: 0.00005397288022722951",
            "extra": "mean: 1.551019607709574 msec\nrounds: 441"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 434.7052030364449,
            "unit": "iter/sec",
            "range": "stddev: 0.00005442189083675107",
            "extra": "mean: 2.3004095488504235 msec\nrounds: 348"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1381.5218623076323,
            "unit": "iter/sec",
            "range": "stddev: 0.000018528498005944045",
            "extra": "mean: 723.8394319215801 usec\nrounds: 1322"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4476.260836476613,
            "unit": "iter/sec",
            "range": "stddev: 0.0010299925167050203",
            "extra": "mean: 223.40074373036921 usec\nrounds: 1276"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 23.499939177751454,
            "unit": "iter/sec",
            "range": "stddev: 0.0064477946682937465",
            "extra": "mean: 42.553301624999484 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 63231.590960408525,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012497754349649782",
            "extra": "mean: 15.814879632336538 usec\nrounds: 6854"
          }
        ]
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
        "date": 1793694556802,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 365.6389906236303,
            "unit": "iter/sec",
            "range": "stddev: 0.000038715325807713976",
            "extra": "mean: 2.7349380827641214 msec\nrounds: 290"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 251.60433001869632,
            "unit": "iter/sec",
            "range": "stddev: 0.00003996079961853828",
            "extra": "mean: 3.9744943973169757 msec\nrounds: 224"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 780.2254389528644,
            "unit": "iter/sec",
            "range": "stddev: 0.0000731925693425505",
            "extra": "mean: 1.281680845144057 msec\nrounds: 762"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3025.466711969265,
            "unit": "iter/sec",
            "range": "stddev: 0.00021422960124848606",
            "extra": "mean: 330.52751697575405 usec\nrounds: 1178"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.334335385688718,
            "unit": "iter/sec",
            "range": "stddev: 0.0005197646170708889",
            "extra": "mean: 65.21312954543066 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 34745.001521443664,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024010931759262603",
            "extra": "mean: 28.781118325259747 usec\nrounds: 6347"
          }
        ]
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
        "date": 1793779073102,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 347.3890244658706,
            "unit": "iter/sec",
            "range": "stddev: 0.00022857953102643256",
            "extra": "mean: 2.8786171397831413 msec\nrounds: 279"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 237.26257732917782,
            "unit": "iter/sec",
            "range": "stddev: 0.00006537539410766548",
            "extra": "mean: 4.214739683167992 msec\nrounds: 202"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 731.0821591732625,
            "unit": "iter/sec",
            "range": "stddev: 0.0001251457422067036",
            "extra": "mean: 1.3678353211776373 msec\nrounds: 713"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2240.143554027004,
            "unit": "iter/sec",
            "range": "stddev: 0.0003269988734710514",
            "extra": "mean: 446.399963164122 usec\nrounds: 923"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.226582987010069,
            "unit": "iter/sec",
            "range": "stddev: 0.005100467837882341",
            "extra": "mean: 81.78900033332563 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28265.197710193752,
            "unit": "iter/sec",
            "range": "stddev: 0.000004082860019343384",
            "extra": "mean: 35.37919706959464 usec\nrounds: 5460"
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
        "date": 1793866977393,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 459.22947720377266,
            "unit": "iter/sec",
            "range": "stddev: 0.000055995221385935776",
            "extra": "mean: 2.1775605653386068 msec\nrounds: 352"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 320.0038402305284,
            "unit": "iter/sec",
            "range": "stddev: 0.00007099976765241928",
            "extra": "mean: 3.124962498198795 msec\nrounds: 279"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 995.2816676827955,
            "unit": "iter/sec",
            "range": "stddev: 0.000013116925072676003",
            "extra": "mean: 1.0047407005176632 msec\nrounds: 975"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2938.8666459723945,
            "unit": "iter/sec",
            "range": "stddev: 0.0010222110116114166",
            "extra": "mean: 340.26722558863366 usec\nrounds: 1055"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.675897882405769,
            "unit": "iter/sec",
            "range": "stddev: 0.047772312624572995",
            "extra": "mean: 73.12134154544351 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44545.95159678603,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018796843497396203",
            "extra": "mean: 22.448729102290624 usec\nrounds: 6257"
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
        "date": 1793953514777,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 369.2760240584074,
            "unit": "iter/sec",
            "range": "stddev: 0.00009912243159768041",
            "extra": "mean: 2.7080014267100987 msec\nrounds: 307"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 257.2321347845727,
            "unit": "iter/sec",
            "range": "stddev: 0.0000950711096787278",
            "extra": "mean: 3.887539170941772 msec\nrounds: 234"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 800.4963559083982,
            "unit": "iter/sec",
            "range": "stddev: 0.00006152770160706705",
            "extra": "mean: 1.249224924784581 msec\nrounds: 811"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2864.461106971043,
            "unit": "iter/sec",
            "range": "stddev: 0.0001578941867221627",
            "extra": "mean: 349.1058047764616 usec\nrounds: 963"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.488670824908732,
            "unit": "iter/sec",
            "range": "stddev: 0.001300453491294722",
            "extra": "mean: 74.1362891111079 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 26443.642829079196,
            "unit": "iter/sec",
            "range": "stddev: 0.00003119573909392961",
            "extra": "mean: 37.816272382121774 usec\nrounds: 6065"
          }
        ]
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
        "date": 1794037505096,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 459.02402402336537,
            "unit": "iter/sec",
            "range": "stddev: 0.000043713409486004756",
            "extra": "mean: 2.1785352131135904 msec\nrounds: 366"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 312.35740166132217,
            "unit": "iter/sec",
            "range": "stddev: 0.00004762915175370307",
            "extra": "mean: 3.2014608736061385 msec\nrounds: 269"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1019.9842081825985,
            "unit": "iter/sec",
            "range": "stddev: 0.00005810680240748438",
            "extra": "mean: 980.4073356996317 usec\nrounds: 986"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1864.6709983327873,
            "unit": "iter/sec",
            "range": "stddev: 0.0010954937675568973",
            "extra": "mean: 536.2876351346192 usec\nrounds: 74"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.732900281556917,
            "unit": "iter/sec",
            "range": "stddev: 0.07842699720452598",
            "extra": "mean: 93.17146100000286 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 45371.607680130626,
            "unit": "iter/sec",
            "range": "stddev: 0.000001987375546439593",
            "extra": "mean: 22.04021526082985 usec\nrounds: 6081"
          }
        ]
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
        "date": 1794124408305,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 386.11604786555864,
            "unit": "iter/sec",
            "range": "stddev: 0.000046279049213480617",
            "extra": "mean: 2.589894943574552 msec\nrounds: 319"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 258.7202364083009,
            "unit": "iter/sec",
            "range": "stddev: 0.0000594067822908845",
            "extra": "mean: 3.865178904760446 msec\nrounds: 231"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 856.346220960972,
            "unit": "iter/sec",
            "range": "stddev: 0.00002355570892738243",
            "extra": "mean: 1.167751985730518 msec\nrounds: 841"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3060.3343830644308,
            "unit": "iter/sec",
            "range": "stddev: 0.00018520493020831178",
            "extra": "mean: 326.76167857143156 usec\nrounds: 980"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.595265437174954,
            "unit": "iter/sec",
            "range": "stddev: 0.0018794189542492062",
            "extra": "mean: 68.51536919999717 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 33645.02516284837,
            "unit": "iter/sec",
            "range": "stddev: 0.000002820220374420426",
            "extra": "mean: 29.7220761512232 usec\nrounds: 6080"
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
        "date": 1794213364498,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 455.3038400786652,
            "unit": "iter/sec",
            "range": "stddev: 0.00005840808854825782",
            "extra": "mean: 2.1963355280008727 msec\nrounds: 375"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 302.7929666498994,
            "unit": "iter/sec",
            "range": "stddev: 0.000255157497098154",
            "extra": "mean: 3.3025866190486433 msec\nrounds: 273"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 934.2790343171835,
            "unit": "iter/sec",
            "range": "stddev: 0.000028128585309696793",
            "extra": "mean: 1.0703440441975118 msec\nrounds: 905"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2279.1845991381874,
            "unit": "iter/sec",
            "range": "stddev: 0.00031778927866802335",
            "extra": "mean: 438.7534034663639 usec\nrounds: 808"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.856399187914269,
            "unit": "iter/sec",
            "range": "stddev: 0.0005277234984731037",
            "extra": "mean: 77.78227677778204 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 39544.43985279064,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035193765386119347",
            "extra": "mean: 25.288005184107583 usec\nrounds: 6173"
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
        "date": 1794300615666,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 679.214491351514,
            "unit": "iter/sec",
            "range": "stddev: 0.000024274004821688403",
            "extra": "mean: 1.4722889642860548 msec\nrounds: 476"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 440.4509701787255,
            "unit": "iter/sec",
            "range": "stddev: 0.00022685089080752834",
            "extra": "mean: 2.270400266332077 msec\nrounds: 398"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1405.447543327985,
            "unit": "iter/sec",
            "range": "stddev: 0.00001598210448551927",
            "extra": "mean: 711.5171282964299 usec\nrounds: 1403"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4132.696069471258,
            "unit": "iter/sec",
            "range": "stddev: 0.0005139664730492127",
            "extra": "mean: 241.97279044716714 usec\nrounds: 1298"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 22.116022036620265,
            "unit": "iter/sec",
            "range": "stddev: 0.009780552380451264",
            "extra": "mean: 45.21608806249944 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 64653.45793752123,
            "unit": "iter/sec",
            "range": "stddev: 8.65416201443662e-7",
            "extra": "mean: 15.467076810746365 usec\nrounds: 7538"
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
        "date": 1794384846760,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 475.73568494953315,
            "unit": "iter/sec",
            "range": "stddev: 0.000030122903638725476",
            "extra": "mean: 2.1020075467033377 msec\nrounds: 364"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 321.666227238017,
            "unit": "iter/sec",
            "range": "stddev: 0.00003612132363373257",
            "extra": "mean: 3.108812537102472 msec\nrounds: 283"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1073.5490747396811,
            "unit": "iter/sec",
            "range": "stddev: 0.000016926892848359608",
            "extra": "mean: 931.4897879656637 usec\nrounds: 1047"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3135.8433288610972,
            "unit": "iter/sec",
            "range": "stddev: 0.0009134081862935888",
            "extra": "mean: 318.89348259091395 usec\nrounds: 1235"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.031858830504987,
            "unit": "iter/sec",
            "range": "stddev: 0.012044528917442423",
            "extra": "mean: 62.375798750000655 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44712.467212627875,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018532114262572594",
            "extra": "mean: 22.36512682792812 usec\nrounds: 7112"
          }
        ]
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
        "date": 1794473281637,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 352.61360232298756,
            "unit": "iter/sec",
            "range": "stddev: 0.00003910885717320132",
            "extra": "mean: 2.8359654687513114 msec\nrounds: 288"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 244.23363412903612,
            "unit": "iter/sec",
            "range": "stddev: 0.00005144202169846093",
            "extra": "mean: 4.094440159997248 msec\nrounds: 200"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 749.2167619111318,
            "unit": "iter/sec",
            "range": "stddev: 0.000017285029049666706",
            "extra": "mean: 1.3347272122545153 msec\nrounds: 669"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2499.4312756478334,
            "unit": "iter/sec",
            "range": "stddev: 0.0002705896414793689",
            "extra": "mean: 400.0910166016898 usec\nrounds: 1084"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.51505777323751,
            "unit": "iter/sec",
            "range": "stddev: 0.002414303171434835",
            "extra": "mean: 73.99154459999409 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29706.09627932221,
            "unit": "iter/sec",
            "range": "stddev: 0.000003959880569402023",
            "extra": "mean: 33.663123912248246 usec\nrounds: 5399"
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
        "date": 1794559199263,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 475.8064734762101,
            "unit": "iter/sec",
            "range": "stddev: 0.000030186181317515373",
            "extra": "mean: 2.1016948186813584 msec\nrounds: 364"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 316.3858465646157,
            "unit": "iter/sec",
            "range": "stddev: 0.00004236342970070339",
            "extra": "mean: 3.1606976445318624 msec\nrounds: 256"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1068.1876732613582,
            "unit": "iter/sec",
            "range": "stddev: 0.000028016185643568325",
            "extra": "mean: 936.1650813164979 usec\nrounds: 1033"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 953.9779030171449,
            "unit": "iter/sec",
            "range": "stddev: 0.014652472510493906",
            "extra": "mean: 1.0482423092162838 msec\nrounds: 1161"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 10.980385956174622,
            "unit": "iter/sec",
            "range": "stddev: 0.03330226089830154",
            "extra": "mean: 91.07147999999654 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44676.449982845836,
            "unit": "iter/sec",
            "range": "stddev: 0.000002559610543476915",
            "extra": "mean: 22.383157130523227 usec\nrounds: 6886"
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
        "date": 1794643138636,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 474.74576697631176,
            "unit": "iter/sec",
            "range": "stddev: 0.00011794422800718965",
            "extra": "mean: 2.10639055587387 msec\nrounds: 349"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 315.6289032938508,
            "unit": "iter/sec",
            "range": "stddev: 0.00011798690943725424",
            "extra": "mean: 3.168277650000257 msec\nrounds: 280"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 961.5789138628528,
            "unit": "iter/sec",
            "range": "stddev: 0.000020577736057507055",
            "extra": "mean: 1.0399562486065779 msec\nrounds: 897"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2343.8837883906353,
            "unit": "iter/sec",
            "range": "stddev: 0.0011070618295553256",
            "extra": "mean: 426.6423126236233 usec\nrounds: 1014"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.490156728074197,
            "unit": "iter/sec",
            "range": "stddev: 0.009086419680878631",
            "extra": "mean: 87.03101477777706 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41018.56052142252,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026733042885153274",
            "extra": "mean: 24.379207541369862 usec\nrounds: 6524"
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
        "date": 1794730808820,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 316.02534176948365,
            "unit": "iter/sec",
            "range": "stddev: 0.0001682935412013977",
            "extra": "mean: 3.164303199233382 msec\nrounds: 261"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 228.33710303462007,
            "unit": "iter/sec",
            "range": "stddev: 0.00022549928702452369",
            "extra": "mean: 4.379489739993687 msec\nrounds: 200"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 738.9600404769159,
            "unit": "iter/sec",
            "range": "stddev: 0.00007362879082344778",
            "extra": "mean: 1.353253146617525 msec\nrounds: 723"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2504.3985401717478,
            "unit": "iter/sec",
            "range": "stddev: 0.0003233462694107737",
            "extra": "mean: 399.29746961576706 usec\nrounds: 1086"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.969378188494694,
            "unit": "iter/sec",
            "range": "stddev: 0.002918767601562084",
            "extra": "mean: 77.10469888888838 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27826.85924826031,
            "unit": "iter/sec",
            "range": "stddev: 0.000004678812877447847",
            "extra": "mean: 35.93650260988467 usec\nrounds: 5364"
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
        "date": 1794817718559,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 358.0218121554477,
            "unit": "iter/sec",
            "range": "stddev: 0.00003231062192101006",
            "extra": "mean: 2.7931259103448562 msec\nrounds: 290"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 245.22151226486145,
            "unit": "iter/sec",
            "range": "stddev: 0.000037727848973273335",
            "extra": "mean: 4.0779456531526055 msec\nrounds: 222"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 728.5754866679765,
            "unit": "iter/sec",
            "range": "stddev: 0.000025902521025289936",
            "extra": "mean: 1.3725413746396273 msec\nrounds: 694"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2597.1899152742208,
            "unit": "iter/sec",
            "range": "stddev: 0.00028785643150479296",
            "extra": "mean: 385.03152739002394 usec\nrounds: 931"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.617313899344156,
            "unit": "iter/sec",
            "range": "stddev: 0.004110401948466167",
            "extra": "mean: 73.43592189999839 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29766.523581385496,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035908666560321868",
            "extra": "mean: 33.59478634667806 usec\nrounds: 6211"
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
        "date": 1794908548024,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 702.11196843014,
            "unit": "iter/sec",
            "range": "stddev: 0.000012061022630408476",
            "extra": "mean: 1.4242742539141031 msec\nrounds: 575"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 463.0691679437384,
            "unit": "iter/sec",
            "range": "stddev: 0.00013753509326796634",
            "extra": "mean: 2.1595046036869747 msec\nrounds: 434"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1471.578505542268,
            "unit": "iter/sec",
            "range": "stddev: 0.000007859633685922336",
            "extra": "mean: 679.5424071728378 usec\nrounds: 1422"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 5485.438822055143,
            "unit": "iter/sec",
            "range": "stddev: 0.0004168635747378794",
            "extra": "mean: 182.30082085307913 usec\nrounds: 1736"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 27.78832458210681,
            "unit": "iter/sec",
            "range": "stddev: 0.0008093649875525376",
            "extra": "mean: 35.98633652940381 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 65530.33246113536,
            "unit": "iter/sec",
            "range": "stddev: 7.913606506231376e-7",
            "extra": "mean: 15.26010875334836 usec\nrounds: 8294"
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
        "date": 1794992473873,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 359.2190060658288,
            "unit": "iter/sec",
            "range": "stddev: 0.00006472433906607938",
            "extra": "mean: 2.7838170673428806 msec\nrounds: 297"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 222.1354158494767,
            "unit": "iter/sec",
            "range": "stddev: 0.0005882148627021564",
            "extra": "mean: 4.501758515974867 msec\nrounds: 219"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 705.9503546468134,
            "unit": "iter/sec",
            "range": "stddev: 0.00015455795531828118",
            "extra": "mean: 1.4165302041675432 msec\nrounds: 720"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2587.689508713737,
            "unit": "iter/sec",
            "range": "stddev: 0.0002497344733793289",
            "extra": "mean: 386.44512667869117 usec\nrounds: 1042"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.682395152530386,
            "unit": "iter/sec",
            "range": "stddev: 0.0018834356635132681",
            "extra": "mean: 73.08661888887652 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 30079.463620094655,
            "unit": "iter/sec",
            "range": "stddev: 0.000004272428027135155",
            "extra": "mean: 33.245273673429054 usec\nrounds: 6621"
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
        "date": 1795079972596,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 546.666398180109,
            "unit": "iter/sec",
            "range": "stddev: 0.00007300127204723431",
            "extra": "mean: 1.8292691910991246 msec\nrounds: 382"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 363.2439934732478,
            "unit": "iter/sec",
            "range": "stddev: 0.00008563295318296399",
            "extra": "mean: 2.7529705045863286 msec\nrounds: 327"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1109.099627573543,
            "unit": "iter/sec",
            "range": "stddev: 0.000039093211332037305",
            "extra": "mean: 901.6322565969766 usec\nrounds: 1099"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2600.583711368488,
            "unit": "iter/sec",
            "range": "stddev: 0.002182461670083",
            "extra": "mean: 384.529056160925 usec\nrounds: 1193"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.49710364126548,
            "unit": "iter/sec",
            "range": "stddev: 0.0011894405882234547",
            "extra": "mean: 64.52818688888505 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 47252.93793513475,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020688737826427364",
            "extra": "mean: 21.162705298297517 usec\nrounds: 7455"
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
        "date": 1795165319060,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 354.12353492939195,
            "unit": "iter/sec",
            "range": "stddev: 0.00003901432912750087",
            "extra": "mean: 2.8238733135864247 msec\nrounds: 287"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 244.98165886350304,
            "unit": "iter/sec",
            "range": "stddev: 0.00005307369915049791",
            "extra": "mean: 4.081938234229903 msec\nrounds: 222"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 753.3925509090853,
            "unit": "iter/sec",
            "range": "stddev: 0.000021827785368007562",
            "extra": "mean: 1.3273292904122085 msec\nrounds: 730"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2549.038798039392,
            "unit": "iter/sec",
            "range": "stddev: 0.0002717363275091097",
            "extra": "mean: 392.30473885652736 usec\nrounds: 942"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.66701428899313,
            "unit": "iter/sec",
            "range": "stddev: 0.0019393244903337385",
            "extra": "mean: 73.16887060002273 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 29712.379810497863,
            "unit": "iter/sec",
            "range": "stddev: 0.000003889215064539813",
            "extra": "mean: 33.65600488341509 usec\nrounds: 6554"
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
        "date": 1795250610338,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 341.49190657512446,
            "unit": "iter/sec",
            "range": "stddev: 0.000035416521457854925",
            "extra": "mean: 2.9283270869554596 msec\nrounds: 276"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 233.61425258971968,
            "unit": "iter/sec",
            "range": "stddev: 0.00006701665732453794",
            "extra": "mean: 4.280560748817966 msec\nrounds: 211"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 686.2397884234189,
            "unit": "iter/sec",
            "range": "stddev: 0.00007857150060249498",
            "extra": "mean: 1.457216583575575 msec\nrounds: 682"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2403.719022164076,
            "unit": "iter/sec",
            "range": "stddev: 0.00031977555550539153",
            "extra": "mean: 416.02200206399203 usec\nrounds: 968"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.284445952938606,
            "unit": "iter/sec",
            "range": "stddev: 0.0201823171714689",
            "extra": "mean: 81.40375266666273 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28382.198731363955,
            "unit": "iter/sec",
            "range": "stddev: 0.000003887244878442915",
            "extra": "mean: 35.233352055101456 usec\nrounds: 6303"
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
        "date": 1795336893146,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 345.5759967847081,
            "unit": "iter/sec",
            "range": "stddev: 0.000029234582276859702",
            "extra": "mean: 2.893719498183187 msec\nrounds: 275"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 243.01024391200684,
            "unit": "iter/sec",
            "range": "stddev: 0.000041927150184991634",
            "extra": "mean: 4.115052863212205 msec\nrounds: 212"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 791.9296283546824,
            "unit": "iter/sec",
            "range": "stddev: 0.000010965000889039657",
            "extra": "mean: 1.262738460837241 msec\nrounds: 766"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2592.464054735103,
            "unit": "iter/sec",
            "range": "stddev: 0.0003248288109310664",
            "extra": "mean: 385.7334099477725 usec\nrounds: 583"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.514945670875115,
            "unit": "iter/sec",
            "range": "stddev: 0.001595113215887477",
            "extra": "mean: 68.89450520001219 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 33249.228197233955,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027586373400843857",
            "extra": "mean: 30.075886094799376 usec\nrounds: 6163"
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
        "date": 1795426729608,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 341.2770775276069,
            "unit": "iter/sec",
            "range": "stddev: 0.00004534185658475744",
            "extra": "mean: 2.9301704270457694 msec\nrounds: 281"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 227.8258123508939,
            "unit": "iter/sec",
            "range": "stddev: 0.000050921352744505774",
            "extra": "mean: 4.389318267676426 msec\nrounds: 198"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 668.7545540512571,
            "unit": "iter/sec",
            "range": "stddev: 0.000021406181770713998",
            "extra": "mean: 1.4953169200001508 msec\nrounds: 650"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2655.532461645945,
            "unit": "iter/sec",
            "range": "stddev: 0.00026461224823552714",
            "extra": "mean: 376.57231249968703 usec\nrounds: 1056"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.738020221406337,
            "unit": "iter/sec",
            "range": "stddev: 0.0012341893171095113",
            "extra": "mean: 72.79069210000273 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28001.42055138821,
            "unit": "iter/sec",
            "range": "stddev: 0.000003308119016072053",
            "extra": "mean: 35.71247387841627 usec\nrounds: 6508"
          }
        ]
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
        "date": 1795519988222,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 335.7723947468363,
            "unit": "iter/sec",
            "range": "stddev: 0.00007205359015103161",
            "extra": "mean: 2.9782079040594573 msec\nrounds: 271"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 229.5469181505273,
            "unit": "iter/sec",
            "range": "stddev: 0.00007002948936032371",
            "extra": "mean: 4.356407866666464 msec\nrounds: 195"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 671.9436168966383,
            "unit": "iter/sec",
            "range": "stddev: 0.00004732005599920759",
            "extra": "mean: 1.4882201048630914 msec\nrounds: 658"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2418.8798144187253,
            "unit": "iter/sec",
            "range": "stddev: 0.00029657027684094894",
            "extra": "mean: 413.41450453184564 usec\nrounds: 993"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.141606061960044,
            "unit": "iter/sec",
            "range": "stddev: 0.0015726775788870706",
            "extra": "mean: 76.0942 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28353.763321694143,
            "unit": "iter/sec",
            "range": "stddev: 0.000003608886912356746",
            "extra": "mean: 35.268686863689666 usec\nrounds: 6189"
          }
        ]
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
        "date": 1795601994472,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 435.7953306196485,
            "unit": "iter/sec",
            "range": "stddev: 0.00006473039674775065",
            "extra": "mean: 2.2946551505683197 msec\nrounds: 352"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 294.2142061354416,
            "unit": "iter/sec",
            "range": "stddev: 0.00008475508122990637",
            "extra": "mean: 3.398884143410973 msec\nrounds: 258"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 876.6417314644673,
            "unit": "iter/sec",
            "range": "stddev: 0.000033518839195828334",
            "extra": "mean: 1.1407168562799965 msec\nrounds: 828"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2190.9245886666654,
            "unit": "iter/sec",
            "range": "stddev: 0.0011670435869906499",
            "extra": "mean: 456.42830664864266 usec\nrounds: 737"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.986165280366068,
            "unit": "iter/sec",
            "range": "stddev: 0.012028049945735345",
            "extra": "mean: 83.42951866666226 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 37915.17590555105,
            "unit": "iter/sec",
            "range": "stddev: 0.000002985792525869275",
            "extra": "mean: 26.374663340374823 usec\nrounds: 6113"
          }
        ]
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
        "date": 1795687180532,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 353.3973660194779,
            "unit": "iter/sec",
            "range": "stddev: 0.00004669622329624541",
            "extra": "mean: 2.829675872414069 msec\nrounds: 290"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 242.91762784369243,
            "unit": "iter/sec",
            "range": "stddev: 0.00005129488315680271",
            "extra": "mean: 4.116621790179258 msec\nrounds: 224"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 744.7480696499614,
            "unit": "iter/sec",
            "range": "stddev: 0.000027568908520335506",
            "extra": "mean: 1.342735940853139 msec\nrounds: 727"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3168.0130735958337,
            "unit": "iter/sec",
            "range": "stddev: 0.00021509372113228108",
            "extra": "mean: 315.65526302104433 usec\nrounds: 1152"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.320076592233626,
            "unit": "iter/sec",
            "range": "stddev: 0.0004326530503598478",
            "extra": "mean: 65.27382509999597 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 33185.74800294591,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030374940517730025",
            "extra": "mean: 30.133417511373548 usec\nrounds: 5231"
          }
        ]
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
        "date": 1795773825249,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 384.9048746823379,
            "unit": "iter/sec",
            "range": "stddev: 0.00013243372379353755",
            "extra": "mean: 2.598044518987452 msec\nrounds: 316"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 257.8013901131339,
            "unit": "iter/sec",
            "range": "stddev: 0.00018462365936118823",
            "extra": "mean: 3.87895503418798 msec\nrounds: 234"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 819.0976468441606,
            "unit": "iter/sec",
            "range": "stddev: 0.00006338665436131635",
            "extra": "mean: 1.2208556621458069 msec\nrounds: 811"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3331.5822699403316,
            "unit": "iter/sec",
            "range": "stddev: 0.000147681531498456",
            "extra": "mean: 300.1576785369043 usec\nrounds: 1039"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.156097512003715,
            "unit": "iter/sec",
            "range": "stddev: 0.0009514487817898881",
            "extra": "mean: 65.98004527273557 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 32651.60853397131,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026458058158860525",
            "extra": "mean: 30.62636252543523 usec\nrounds: 6463"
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
        "date": 1795857637607,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 332.4545653212561,
            "unit": "iter/sec",
            "range": "stddev: 0.000031650907986759914",
            "extra": "mean: 3.007929817518626 msec\nrounds: 274"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 230.88372299360302,
            "unit": "iter/sec",
            "range": "stddev: 0.0000550144183731654",
            "extra": "mean: 4.3311844898988685 msec\nrounds: 198"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 642.8370062032438,
            "unit": "iter/sec",
            "range": "stddev: 0.00005230630052647185",
            "extra": "mean: 1.5556042828122951 msec\nrounds: 640"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2362.356491293385,
            "unit": "iter/sec",
            "range": "stddev: 0.0003282790679953047",
            "extra": "mean: 423.30613676875765 usec\nrounds: 1009"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.776991711220305,
            "unit": "iter/sec",
            "range": "stddev: 0.0024161685386096072",
            "extra": "mean: 78.26568433333453 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27431.762958185394,
            "unit": "iter/sec",
            "range": "stddev: 0.0000038089431327014265",
            "extra": "mean: 36.45409161359091 usec\nrounds: 5676"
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
        "date": 1795943699158,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 451.22245294684365,
            "unit": "iter/sec",
            "range": "stddev: 0.00009207070717746266",
            "extra": "mean: 2.216201772472092 msec\nrounds: 356"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 308.3022286408863,
            "unit": "iter/sec",
            "range": "stddev: 0.00007161132646946709",
            "extra": "mean: 3.2435704549019353 msec\nrounds: 255"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 982.2079122010421,
            "unit": "iter/sec",
            "range": "stddev: 0.000015818045987227925",
            "extra": "mean: 1.018114380446282 msec\nrounds: 941"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3284.3854723804884,
            "unit": "iter/sec",
            "range": "stddev: 0.0004491009154306276",
            "extra": "mean: 304.4709606741776 usec\nrounds: 1068"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 17.60469837241705,
            "unit": "iter/sec",
            "range": "stddev: 0.005581858071617182",
            "extra": "mean: 56.80301808333136 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 42484.57784529799,
            "unit": "iter/sec",
            "range": "stddev: 0.000002271193835162587",
            "extra": "mean: 23.537953081265595 usec\nrounds: 6458"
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
        "date": 1796034425032,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 627.4239185433511,
            "unit": "iter/sec",
            "range": "stddev: 0.0000448219866966242",
            "extra": "mean: 1.5938187411178624 msec\nrounds: 394"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 416.41906044146015,
            "unit": "iter/sec",
            "range": "stddev: 0.000054358840002354245",
            "extra": "mean: 2.401427059894582 msec\nrounds: 384"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1249.5403557099362,
            "unit": "iter/sec",
            "range": "stddev: 0.000027839731658409137",
            "extra": "mean: 800.2942805571431 usec\nrounds: 1219"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4869.9220199017645,
            "unit": "iter/sec",
            "range": "stddev: 0.000275063656083329",
            "extra": "mean: 205.34209704248445 usec\nrounds: 1319"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 24.802173831170123,
            "unit": "iter/sec",
            "range": "stddev: 0.0010404886398066317",
            "extra": "mean: 40.319046499998734 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 56426.41240177216,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021036748556799458",
            "extra": "mean: 17.722197060477896 usec\nrounds: 6328"
          }
        ]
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
        "date": 1796148002879,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 450.86296930563725,
            "unit": "iter/sec",
            "range": "stddev: 0.00003199010927223611",
            "extra": "mean: 2.2179688022284796 msec\nrounds: 359"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 308.18992076066087,
            "unit": "iter/sec",
            "range": "stddev: 0.00003390630291088948",
            "extra": "mean: 3.2447524485286334 msec\nrounds: 272"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1005.6847004703777,
            "unit": "iter/sec",
            "range": "stddev: 0.000010279418230707464",
            "extra": "mean: 994.3474326817153 usec\nrounds: 973"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2607.5221632463204,
            "unit": "iter/sec",
            "range": "stddev: 0.0008153443173131907",
            "extra": "mean: 383.50584861569007 usec\nrounds: 1156"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 18.070229259346235,
            "unit": "iter/sec",
            "range": "stddev: 0.0026045100685214233",
            "extra": "mean: 55.33964100000462 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 42802.73603496793,
            "unit": "iter/sec",
            "range": "stddev: 0.000002239833919414662",
            "extra": "mean: 23.3629924774679 usec\nrounds: 6115"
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
        "date": 1796253384042,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 628.8666953011937,
            "unit": "iter/sec",
            "range": "stddev: 0.00002274905277051658",
            "extra": "mean: 1.590162124138333 msec\nrounds: 435"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 421.455713010759,
            "unit": "iter/sec",
            "range": "stddev: 0.00006353422776679385",
            "extra": "mean: 2.3727285433059766 msec\nrounds: 381"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1286.0167311303924,
            "unit": "iter/sec",
            "range": "stddev: 0.000035713508390764784",
            "extra": "mean: 777.5948599992262 usec\nrounds: 1250"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4949.185517051868,
            "unit": "iter/sec",
            "range": "stddev: 0.0004170215727891771",
            "extra": "mean: 202.05344830065695 usec\nrounds: 1499"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 24.457125042557763,
            "unit": "iter/sec",
            "range": "stddev: 0.0009566571706740682",
            "extra": "mean: 40.88788025002543 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 58084.569810831774,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012116618741128148",
            "extra": "mean: 17.216276254722594 usec\nrounds: 7037"
          }
        ]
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
        "date": 1796351322545,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 446.88089953029004,
            "unit": "iter/sec",
            "range": "stddev: 0.000034377933453030915",
            "extra": "mean: 2.23773269578334 msec\nrounds: 332"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 301.092141864321,
            "unit": "iter/sec",
            "range": "stddev: 0.00015285194486077463",
            "extra": "mean: 3.3212424402979703 msec\nrounds: 268"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 939.9315807003431,
            "unit": "iter/sec",
            "range": "stddev: 0.000036344289042027715",
            "extra": "mean: 1.0639072253055908 msec\nrounds: 901"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3171.7620171111857,
            "unit": "iter/sec",
            "range": "stddev: 0.00044181176833843375",
            "extra": "mean: 315.2821663810678 usec\nrounds: 1166"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 18.0263766810699,
            "unit": "iter/sec",
            "range": "stddev: 0.0008530336732403496",
            "extra": "mean: 55.474265166672865 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41351.713738222956,
            "unit": "iter/sec",
            "range": "stddev: 0.000002382630512461145",
            "extra": "mean: 24.182794607510115 usec\nrounds: 7084"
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
        "date": 1796463770327,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 447.71129384633906,
            "unit": "iter/sec",
            "range": "stddev: 0.00002800784796810705",
            "extra": "mean: 2.2335822521001987 msec\nrounds: 357"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 300.31331958702407,
            "unit": "iter/sec",
            "range": "stddev: 0.00006286621985485729",
            "extra": "mean: 3.3298556366902083 msec\nrounds: 278"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 967.8076900692589,
            "unit": "iter/sec",
            "range": "stddev: 0.000012214168378171198",
            "extra": "mean: 1.0332631268185493 msec\nrounds: 962"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3118.5925832202493,
            "unit": "iter/sec",
            "range": "stddev: 0.00035767556150814814",
            "extra": "mean: 320.6574675321657 usec\nrounds: 1078"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.502773159138224,
            "unit": "iter/sec",
            "range": "stddev: 0.08706403784538246",
            "extra": "mean: 86.93555772727409 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41212.85741474575,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016731774343291064",
            "extra": "mean: 24.264272431695193 usec\nrounds: 6765"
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
        "date": 1796548936708,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 443.62988897630055,
            "unit": "iter/sec",
            "range": "stddev: 0.00017538565513570108",
            "extra": "mean: 2.2541312586209035 msec\nrounds: 348"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 305.878287396678,
            "unit": "iter/sec",
            "range": "stddev: 0.00006870041046947684",
            "extra": "mean: 3.2692742218186637 msec\nrounds: 275"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 895.0200840896316,
            "unit": "iter/sec",
            "range": "stddev: 0.000027319816546506528",
            "extra": "mean: 1.1172933633295485 msec\nrounds: 889"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2251.7884461309686,
            "unit": "iter/sec",
            "range": "stddev: 0.0010676390193448836",
            "extra": "mean: 444.0914517161698 usec\nrounds: 932"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.715548650058663,
            "unit": "iter/sec",
            "range": "stddev: 0.01119376602612708",
            "extra": "mean: 85.35665122221934 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 37070.040161159035,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032014505129516",
            "extra": "mean: 26.97596214227392 usec\nrounds: 6049"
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
        "date": 1796639175207,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 609.4611453092858,
            "unit": "iter/sec",
            "range": "stddev: 0.000040660686829997404",
            "extra": "mean: 1.640793687500006 msec\nrounds: 432"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 392.50280416127794,
            "unit": "iter/sec",
            "range": "stddev: 0.00018654182578425155",
            "extra": "mean: 2.5477524985760454 msec\nrounds: 351"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1248.806619580635,
            "unit": "iter/sec",
            "range": "stddev: 0.00003086675733605373",
            "extra": "mean: 800.7644933334934 usec\nrounds: 1125"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3857.5690458670283,
            "unit": "iter/sec",
            "range": "stddev: 0.0008974561595535836",
            "extra": "mean: 259.23061599413046 usec\nrounds: 1388"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 21.647637275041042,
            "unit": "iter/sec",
            "range": "stddev: 0.006204761938278341",
            "extra": "mean: 46.19441776922993 msec\nrounds: 13"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 54426.76867737163,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014855503147219488",
            "extra": "mean: 18.373311962129364 usec\nrounds: 6972"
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
        "date": 1796732267796,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 347.43739360762095,
            "unit": "iter/sec",
            "range": "stddev: 0.00016347424162267896",
            "extra": "mean: 2.8782163877540246 msec\nrounds: 294"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 237.7318450661924,
            "unit": "iter/sec",
            "range": "stddev: 0.00025945470155850714",
            "extra": "mean: 4.206420051640818 msec\nrounds: 213"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 714.4884411254308,
            "unit": "iter/sec",
            "range": "stddev: 0.0000782294007509707",
            "extra": "mean: 1.3996027681355405 msec\nrounds: 703"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2476.050334386552,
            "unit": "iter/sec",
            "range": "stddev: 0.0003605581033668784",
            "extra": "mean: 403.8690111070592 usec\nrounds: 990"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.647764041708356,
            "unit": "iter/sec",
            "range": "stddev: 0.0009700896975176154",
            "extra": "mean: 73.2720757000152 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 28207.521792768013,
            "unit": "iter/sec",
            "range": "stddev: 0.000003505395642785474",
            "extra": "mean: 35.4515369108528 usec\nrounds: 6137"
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
        "date": 1796822844016,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 439.09255817191746,
            "unit": "iter/sec",
            "range": "stddev: 0.00027374247822158147",
            "extra": "mean: 2.277424158959376 msec\nrounds: 346"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 298.32612539385565,
            "unit": "iter/sec",
            "range": "stddev: 0.000052688876485217204",
            "extra": "mean: 3.3520362947756643 msec\nrounds: 268"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1005.7838647567464,
            "unit": "iter/sec",
            "range": "stddev: 0.000020831498882078515",
            "extra": "mean: 994.2493959592947 usec\nrounds: 990"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 571.2643160124367,
            "unit": "iter/sec",
            "range": "stddev: 0.019004990042868028",
            "extra": "mean: 1.7505031768485773 msec\nrounds: 933"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.380459283294497,
            "unit": "iter/sec",
            "range": "stddev: 0.04754836627779606",
            "extra": "mean: 87.86991588888782 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41215.45581903259,
            "unit": "iter/sec",
            "range": "stddev: 0.000002501077076315117",
            "extra": "mean: 24.262742704842708 usec\nrounds: 6374"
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
        "date": 1796918150042,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 435.1281658146453,
            "unit": "iter/sec",
            "range": "stddev: 0.00010785556957098555",
            "extra": "mean: 2.2981734545448327 msec\nrounds: 330"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 296.9512577779781,
            "unit": "iter/sec",
            "range": "stddev: 0.000050912152085183636",
            "extra": "mean: 3.3675560342218556 msec\nrounds: 263"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 873.5591945788242,
            "unit": "iter/sec",
            "range": "stddev: 0.000018883891136792178",
            "extra": "mean: 1.1447421150230555 msec\nrounds: 852"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2133.385095143896,
            "unit": "iter/sec",
            "range": "stddev: 0.0010100173713152387",
            "extra": "mean: 468.73862683124753 usec\nrounds: 887"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.329867631533913,
            "unit": "iter/sec",
            "range": "stddev: 0.0020314749468193136",
            "extra": "mean: 81.1038715000052 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 36319.881876241954,
            "unit": "iter/sec",
            "range": "stddev: 0.000003288215186289659",
            "extra": "mean: 27.533129193741495 usec\nrounds: 5991"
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
        "date": 1796918413180,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 435.1281658146453,
            "unit": "iter/sec",
            "range": "stddev: 0.00010785556957098555",
            "extra": "mean: 2.2981734545448327 msec\nrounds: 330"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 296.9512577779781,
            "unit": "iter/sec",
            "range": "stddev: 0.000050912152085183636",
            "extra": "mean: 3.3675560342218556 msec\nrounds: 263"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 873.5591945788242,
            "unit": "iter/sec",
            "range": "stddev: 0.000018883891136792178",
            "extra": "mean: 1.1447421150230555 msec\nrounds: 852"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2133.385095143896,
            "unit": "iter/sec",
            "range": "stddev: 0.0010100173713152387",
            "extra": "mean: 468.73862683124753 usec\nrounds: 887"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.329867631533913,
            "unit": "iter/sec",
            "range": "stddev: 0.0020314749468193136",
            "extra": "mean: 81.1038715000052 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 36319.881876241954,
            "unit": "iter/sec",
            "range": "stddev: 0.000003288215186289659",
            "extra": "mean: 27.533129193741495 usec\nrounds: 5991"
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
        "date": 1797008554724,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 605.4587945773876,
            "unit": "iter/sec",
            "range": "stddev: 0.00009964996446636739",
            "extra": "mean: 1.6516400603248378 msec\nrounds: 431"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 415.4255658095901,
            "unit": "iter/sec",
            "range": "stddev: 0.00006114115962869758",
            "extra": "mean: 2.4071700980924917 msec\nrounds: 367"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1256.9621172292345,
            "unit": "iter/sec",
            "range": "stddev: 0.00018340792830865354",
            "extra": "mean: 795.5689247058096 usec\nrounds: 1275"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4898.748589668975,
            "unit": "iter/sec",
            "range": "stddev: 0.00035137741599269325",
            "extra": "mean: 204.13376634777933 usec\nrounds: 1254"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 25.076907623520032,
            "unit": "iter/sec",
            "range": "stddev: 0.0014085862110677758",
            "extra": "mean: 39.87732518749976 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 55863.69540258582,
            "unit": "iter/sec",
            "range": "stddev: 0.000001114124892135163",
            "extra": "mean: 17.900713384487485 usec\nrounds: 7292"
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
        "date": 1797091228176,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 335.50624358310665,
            "unit": "iter/sec",
            "range": "stddev: 0.0001651944225177999",
            "extra": "mean: 2.9805704636679726 msec\nrounds: 289"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 232.4581723844842,
            "unit": "iter/sec",
            "range": "stddev: 0.0000358032494785108",
            "extra": "mean: 4.301849187500308 msec\nrounds: 208"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 697.7222033904529,
            "unit": "iter/sec",
            "range": "stddev: 0.0000402411232262291",
            "extra": "mean: 1.433235168869048 msec\nrounds: 681"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2416.350242867701,
            "unit": "iter/sec",
            "range": "stddev: 0.00030510178226281724",
            "extra": "mean: 413.8472901234755 usec\nrounds: 1134"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.128525741076741,
            "unit": "iter/sec",
            "range": "stddev: 0.0018718639290975488",
            "extra": "mean: 76.17001480000027 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27336.604553603967,
            "unit": "iter/sec",
            "range": "stddev: 0.000004307284139454524",
            "extra": "mean: 36.580987885277196 usec\nrounds: 6521"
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
        "date": 1797173845406,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 338.8332348504321,
            "unit": "iter/sec",
            "range": "stddev: 0.00017827254150924528",
            "extra": "mean: 2.951304350181057 msec\nrounds: 277"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 233.02499040878538,
            "unit": "iter/sec",
            "range": "stddev: 0.00022188268732532368",
            "extra": "mean: 4.291385221154798 msec\nrounds: 208"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 662.4433354626468,
            "unit": "iter/sec",
            "range": "stddev: 0.00010601081035915769",
            "extra": "mean: 1.509563077273025 msec\nrounds: 660"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2610.6156548073,
            "unit": "iter/sec",
            "range": "stddev: 0.0003639015243685903",
            "extra": "mean: 383.0514071110227 usec\nrounds: 1125"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.880335922286221,
            "unit": "iter/sec",
            "range": "stddev: 0.00046187542527564287",
            "extra": "mean: 72.04436589999261 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 26712.326577297055,
            "unit": "iter/sec",
            "range": "stddev: 0.000005571189452701406",
            "extra": "mean: 37.43590050482181 usec\nrounds: 6734"
          }
        ]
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
        "date": 1797264976825,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 435.2301235039623,
            "unit": "iter/sec",
            "range": "stddev: 0.00009754798813369923",
            "extra": "mean: 2.297635080837634 msec\nrounds: 334"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 291.16187732010235,
            "unit": "iter/sec",
            "range": "stddev: 0.0001160653872759312",
            "extra": "mean: 3.434515566406393 msec\nrounds: 256"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 872.7219279199525,
            "unit": "iter/sec",
            "range": "stddev: 0.000021147570671712305",
            "extra": "mean: 1.1458403507557124 msec\nrounds: 861"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2085.6534903010997,
            "unit": "iter/sec",
            "range": "stddev: 0.0005704629475212225",
            "extra": "mean: 479.46603050328986 usec\nrounds: 754"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.915018150649976,
            "unit": "iter/sec",
            "range": "stddev: 0.001763503795316592",
            "extra": "mean: 83.92769422222399 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 36547.99414022694,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026316233376003687",
            "extra": "mean: 27.36128270578164 usec\nrounds: 5840"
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
        "date": 1797367873612,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 443.8898203271706,
            "unit": "iter/sec",
            "range": "stddev: 0.00008859403522540137",
            "extra": "mean: 2.2528112928179933 msec\nrounds: 362"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 296.8942192618157,
            "unit": "iter/sec",
            "range": "stddev: 0.000058670881987509705",
            "extra": "mean: 3.3682029999989713 msec\nrounds: 269"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 874.9004764124904,
            "unit": "iter/sec",
            "range": "stddev: 0.00004374377055495238",
            "extra": "mean: 1.1429871476358973 msec\nrounds: 867"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2629.6019319998964,
            "unit": "iter/sec",
            "range": "stddev: 0.0005908231380367531",
            "extra": "mean: 380.2856956525994 usec\nrounds: 943"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.547860146198662,
            "unit": "iter/sec",
            "range": "stddev: 0.0011324861124059416",
            "extra": "mean: 73.81239466666518 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 36014.704639962925,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035948294440665166",
            "extra": "mean: 27.766436237557592 usec\nrounds: 6783"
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
        "date": 1797425442779,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 329.67151536602097,
            "unit": "iter/sec",
            "range": "stddev: 0.00023880399623270912",
            "extra": "mean: 3.033322423654772 msec\nrounds: 262"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 228.64873732901978,
            "unit": "iter/sec",
            "range": "stddev: 0.00021543514845220613",
            "extra": "mean: 4.373520762378081 msec\nrounds: 202"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 657.121506748121,
            "unit": "iter/sec",
            "range": "stddev: 0.000021158015877625816",
            "extra": "mean: 1.5217885729363392 msec\nrounds: 665"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2588.007525657794,
            "unit": "iter/sec",
            "range": "stddev: 0.00025577678974076783",
            "extra": "mean: 386.3976399163793 usec\nrounds: 947"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.567100848448412,
            "unit": "iter/sec",
            "range": "stddev: 0.0027157149039412727",
            "extra": "mean: 73.70771479997984 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27345.910831930767,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036631213060258605",
            "extra": "mean: 36.56853875323613 usec\nrounds: 5303"
          }
        ]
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
        "date": 1797493399276,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 337.54999394650076,
            "unit": "iter/sec",
            "range": "stddev: 0.0001757108935452111",
            "extra": "mean: 2.9625241236369058 msec\nrounds: 275"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 230.55606541512012,
            "unit": "iter/sec",
            "range": "stddev: 0.00009457704493479719",
            "extra": "mean: 4.337339805827632 msec\nrounds: 206"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 694.0231189636578,
            "unit": "iter/sec",
            "range": "stddev: 0.00007321287905176942",
            "extra": "mean: 1.4408741908961744 msec\nrounds: 681"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2443.776865628495,
            "unit": "iter/sec",
            "range": "stddev: 0.00028844136645226703",
            "extra": "mean: 409.2026625118321 usec\nrounds: 1043"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.870469695308534,
            "unit": "iter/sec",
            "range": "stddev: 0.0052552384539756",
            "extra": "mean: 77.69724211110291 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27977.041599949673,
            "unit": "iter/sec",
            "range": "stddev: 0.000002838119225138844",
            "extra": "mean: 35.74359341846205 usec\nrounds: 6503"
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
        "date": 1797577491286,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 454.6563774329656,
            "unit": "iter/sec",
            "range": "stddev: 0.00012455115495887143",
            "extra": "mean: 2.1994632642042724 msec\nrounds: 352"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 302.7091561345291,
            "unit": "iter/sec",
            "range": "stddev: 0.0000952046927564931",
            "extra": "mean: 3.3035010000014107 msec\nrounds: 271"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1010.422497920947,
            "unit": "iter/sec",
            "range": "stddev: 0.00002327775064392768",
            "extra": "mean: 989.685010040461 usec\nrounds: 996"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3242.9265792211336,
            "unit": "iter/sec",
            "range": "stddev: 0.00035589758385321684",
            "extra": "mean: 308.3634413456792 usec\nrounds: 1219"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 16.950079912845958,
            "unit": "iter/sec",
            "range": "stddev: 0.009421599813072348",
            "extra": "mean: 58.996772000002785 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41376.37094551761,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016438679420915814",
            "extra": "mean: 24.168383479468304 usec\nrounds: 6840"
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
        "date": 1797663099183,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 441.5880639591935,
            "unit": "iter/sec",
            "range": "stddev: 0.00011538483812505764",
            "extra": "mean: 2.264553962428678 msec\nrounds: 346"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 298.61329400043263,
            "unit": "iter/sec",
            "range": "stddev: 0.00008569944130564118",
            "extra": "mean: 3.3488127290091487 msec\nrounds: 262"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 876.8660779176873,
            "unit": "iter/sec",
            "range": "stddev: 0.00004383229184908136",
            "extra": "mean: 1.140425003524736 msec\nrounds: 851"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2486.455830412429,
            "unit": "iter/sec",
            "range": "stddev: 0.0005412130974467764",
            "extra": "mean: 402.17887153625 usec\nrounds: 794"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.446542669700307,
            "unit": "iter/sec",
            "range": "stddev: 0.0021332633715323937",
            "extra": "mean: 80.34359633333248 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 37280.63421630862,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028080928675171326",
            "extra": "mean: 26.823578005616234 usec\nrounds: 6038"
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
        "date": 1797750019453,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 341.4040082847021,
            "unit": "iter/sec",
            "range": "stddev: 0.00015744892697363105",
            "extra": "mean: 2.9290810176021265 msec\nrounds: 284"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 232.07031851135883,
            "unit": "iter/sec",
            "range": "stddev: 0.0002295212597468298",
            "extra": "mean: 4.3090387707252376 msec\nrounds: 205"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 688.3130152450714,
            "unit": "iter/sec",
            "range": "stddev: 0.000023801488850774756",
            "extra": "mean: 1.4528273879057099 msec\nrounds: 678"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2550.8320180239457,
            "unit": "iter/sec",
            "range": "stddev: 0.0002731193032137611",
            "extra": "mean: 392.02895092036306 usec\nrounds: 1141"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 13.20444954297931,
            "unit": "iter/sec",
            "range": "stddev: 0.002641848766202097",
            "extra": "mean: 75.73204749998013 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27524.224374382644,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036657168547770573",
            "extra": "mean: 36.331632324968275 usec\nrounds: 6348"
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
        "date": 1797839265691,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 529.7129583342214,
            "unit": "iter/sec",
            "range": "stddev: 0.000030104250394262218",
            "extra": "mean: 1.8878148708022577 msec\nrounds: 387"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 357.73398951469886,
            "unit": "iter/sec",
            "range": "stddev: 0.00010935469376707978",
            "extra": "mean: 2.7953731803807567 msec\nrounds: 316"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1060.001011467962,
            "unit": "iter/sec",
            "range": "stddev: 0.000018033194666190636",
            "extra": "mean: 943.3953262130681 usec\nrounds: 1030"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3319.0931711497897,
            "unit": "iter/sec",
            "range": "stddev: 0.0007273484988440475",
            "extra": "mean: 301.28711320676285 usec\nrounds: 848"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 14.934340121462856,
            "unit": "iter/sec",
            "range": "stddev: 0.011064918522345379",
            "extra": "mean: 66.95977136364077 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 44234.60517113835,
            "unit": "iter/sec",
            "range": "stddev: 0.000002676036309522981",
            "extra": "mean: 22.606735069322326 usec\nrounds: 7217"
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
        "date": 1797926099884,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 444.4617904995505,
            "unit": "iter/sec",
            "range": "stddev: 0.00012870667648760513",
            "extra": "mean: 2.249912189023167 msec\nrounds: 328"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 300.17580281140283,
            "unit": "iter/sec",
            "range": "stddev: 0.00010610572392304148",
            "extra": "mean: 3.3313811127817288 msec\nrounds: 266"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1017.0156249857442,
            "unit": "iter/sec",
            "range": "stddev: 0.000027192096210707698",
            "extra": "mean: 983.2690623745503 usec\nrounds: 994"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1914.296607940121,
            "unit": "iter/sec",
            "range": "stddev: 0.0034781636527163725",
            "extra": "mean: 522.3850869568485 usec\nrounds: 989"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 8.397964854664476,
            "unit": "iter/sec",
            "range": "stddev: 0.06614357356163017",
            "extra": "mean: 119.07646880000584 msec\nrounds: 5"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 40582.23115027553,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020947635727059976",
            "extra": "mean: 24.641326306013376 usec\nrounds: 6451"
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
        "date": 1798011919449,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 443.4620492045163,
            "unit": "iter/sec",
            "range": "stddev: 0.00007690194434153227",
            "extra": "mean: 2.2549843933518177 msec\nrounds: 361"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 305.4057039552654,
            "unit": "iter/sec",
            "range": "stddev: 0.00006522752737659375",
            "extra": "mean: 3.2743330823528956 msec\nrounds: 255"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 968.8636686497214,
            "unit": "iter/sec",
            "range": "stddev: 0.000026309929628922962",
            "extra": "mean: 1.032136958333542 msec\nrounds: 936"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2929.6197761104604,
            "unit": "iter/sec",
            "range": "stddev: 0.0007123349602892626",
            "extra": "mean: 341.34122392075744 usec\nrounds: 1112"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.119716474746056,
            "unit": "iter/sec",
            "range": "stddev: 0.033819179589283745",
            "extra": "mean: 82.51018100000174 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41488.98579856309,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021608176138161467",
            "extra": "mean: 24.102782479552285 usec\nrounds: 6735"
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
        "date": 1798098616172,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 588.2094511720943,
            "unit": "iter/sec",
            "range": "stddev: 0.00008808739308865093",
            "extra": "mean: 1.7000746893939773 msec\nrounds: 396"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 390.6056663758003,
            "unit": "iter/sec",
            "range": "stddev: 0.00031595471729504125",
            "extra": "mean: 2.560126711111005 msec\nrounds: 315"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1267.0170587704783,
            "unit": "iter/sec",
            "range": "stddev: 0.00003088741736325728",
            "extra": "mean: 789.255356175241 usec\nrounds: 1255"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 4723.2760027803315,
            "unit": "iter/sec",
            "range": "stddev: 0.0004184798360992461",
            "extra": "mean: 211.71746038371575 usec\nrounds: 1199"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 23.914151424795374,
            "unit": "iter/sec",
            "range": "stddev: 0.0008008287782401521",
            "extra": "mean: 41.81624437500009 msec\nrounds: 16"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 55883.91794245936,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015976149393819003",
            "extra": "mean: 17.89423570891443 usec\nrounds: 5388"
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
        "date": 1798185704541,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 451.8319101039663,
            "unit": "iter/sec",
            "range": "stddev: 0.000047265300121618044",
            "extra": "mean: 2.2132124306357652 msec\nrounds: 346"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 300.91331021594385,
            "unit": "iter/sec",
            "range": "stddev: 0.00015773259581164335",
            "extra": "mean: 3.323216242187399 msec\nrounds: 256"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1011.8596436780451,
            "unit": "iter/sec",
            "range": "stddev: 0.000018843634002610532",
            "extra": "mean: 988.2793589485038 usec\nrounds: 989"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1393.0901779880335,
            "unit": "iter/sec",
            "range": "stddev: 0.0025544667886115576",
            "extra": "mean: 717.8286199994943 usec\nrounds: 200"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 9.06233898937596,
            "unit": "iter/sec",
            "range": "stddev: 0.11391929949335998",
            "extra": "mean: 110.34678808333354 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41261.21261276823,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018557128402608913",
            "extra": "mean: 24.23583643517426 usec\nrounds: 6340"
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
        "date": 1798271178565,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 420.19173974847246,
            "unit": "iter/sec",
            "range": "stddev: 0.0000673939114474183",
            "extra": "mean: 2.3798659169230736 msec\nrounds: 325"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 297.23734074697666,
            "unit": "iter/sec",
            "range": "stddev: 0.00008237744131341912",
            "extra": "mean: 3.3643148518518413 msec\nrounds: 270"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1017.5882820639301,
            "unit": "iter/sec",
            "range": "stddev: 0.000011822952028659265",
            "extra": "mean: 982.7157187499677 usec\nrounds: 992"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2480.99582489871,
            "unit": "iter/sec",
            "range": "stddev: 0.0016758386464058252",
            "extra": "mean: 403.06395922323907 usec\nrounds: 1030"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.296532750356679,
            "unit": "iter/sec",
            "range": "stddev: 0.017645934205912494",
            "extra": "mean: 65.37429209091076 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41576.79259601148,
            "unit": "iter/sec",
            "range": "stddev: 0.000002007095783526919",
            "extra": "mean: 24.051879367335594 usec\nrounds: 5753"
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
        "date": 1798357422391,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 386.72283735364505,
            "unit": "iter/sec",
            "range": "stddev: 0.00018760637627808274",
            "extra": "mean: 2.585831255384418 msec\nrounds: 325"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 259.04666750118366,
            "unit": "iter/sec",
            "range": "stddev: 0.00004210665800329907",
            "extra": "mean: 3.8603082975210663 msec\nrounds: 242"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 844.3892069217042,
            "unit": "iter/sec",
            "range": "stddev: 0.000021149787845357435",
            "extra": "mean: 1.1842879939756557 msec\nrounds: 830"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3231.8804806048474,
            "unit": "iter/sec",
            "range": "stddev: 0.0001714988272699628",
            "extra": "mean: 309.41738285224267 usec\nrounds: 1178"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.54790142419644,
            "unit": "iter/sec",
            "range": "stddev: 0.0011462575276674743",
            "extra": "mean: 64.31736172727138 msec\nrounds: 11"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 31909.256253276173,
            "unit": "iter/sec",
            "range": "stddev: 0.000003922778605950158",
            "extra": "mean: 31.338868949580373 usec\nrounds: 6074"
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
        "date": 1798447543284,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 669.2603204608071,
            "unit": "iter/sec",
            "range": "stddev: 0.00003696995931555667",
            "extra": "mean: 1.4941868947369659 msec\nrounds: 532"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 450.2832767238827,
            "unit": "iter/sec",
            "range": "stddev: 0.00001681905914938447",
            "extra": "mean: 2.2208242048776063 msec\nrounds: 410"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1401.1430147481713,
            "unit": "iter/sec",
            "range": "stddev: 0.000010151582674778525",
            "extra": "mean: 713.7030192308606 usec\nrounds: 1352"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 5498.103042276364,
            "unit": "iter/sec",
            "range": "stddev: 0.00039846957537817293",
            "extra": "mean: 181.88091280042156 usec\nrounds: 1789"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 25.7472416340138,
            "unit": "iter/sec",
            "range": "stddev: 0.005207083843064389",
            "extra": "mean: 38.839111941177194 msec\nrounds: 17"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 60963.825744269576,
            "unit": "iter/sec",
            "range": "stddev: 8.600714458409619e-7",
            "extra": "mean: 16.403170040456278 usec\nrounds: 8398"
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
        "date": 1798534109603,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 445.2820328089639,
            "unit": "iter/sec",
            "range": "stddev: 0.000025052590168713812",
            "extra": "mean: 2.2457676850146404 msec\nrounds: 327"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 311.08870347402063,
            "unit": "iter/sec",
            "range": "stddev: 0.000030864064966367174",
            "extra": "mean: 3.2145172384361786 msec\nrounds: 281"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 1020.3225082319774,
            "unit": "iter/sec",
            "range": "stddev: 0.000010958310005493482",
            "extra": "mean: 980.0822699999117 usec\nrounds: 1000"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 3214.2855697495283,
            "unit": "iter/sec",
            "range": "stddev: 0.0007148815564126681",
            "extra": "mean: 311.11112510078704 usec\nrounds: 1247"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.210782370963953,
            "unit": "iter/sec",
            "range": "stddev: 0.015757068087030684",
            "extra": "mean: 65.74283791666839 msec\nrounds: 12"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41253.652372,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018587864591188032",
            "extra": "mean: 24.240277951213066 usec\nrounds: 7048"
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
        "date": 1798619377203,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 337.52228336746515,
            "unit": "iter/sec",
            "range": "stddev: 0.00007363044131380056",
            "extra": "mean: 2.962767346863692 msec\nrounds: 271"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 234.2857830244887,
            "unit": "iter/sec",
            "range": "stddev: 0.000055922600914283615",
            "extra": "mean: 4.268291430622041 msec\nrounds: 209"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 670.5131089339261,
            "unit": "iter/sec",
            "range": "stddev: 0.00008367622239088582",
            "extra": "mean: 1.4913951519753843 msec\nrounds: 658"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2451.772058829863,
            "unit": "iter/sec",
            "range": "stddev: 0.0002742703271084583",
            "extra": "mean: 407.86825855143394 usec\nrounds: 994"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 12.305574655022335,
            "unit": "iter/sec",
            "range": "stddev: 0.0015949710090180206",
            "extra": "mean: 81.2639822222252 msec\nrounds: 9"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 27352.107262283007,
            "unit": "iter/sec",
            "range": "stddev: 0.0000039132264281770975",
            "extra": "mean: 36.560254404198794 usec\nrounds: 5790"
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
        "date": 1798705774661,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 451.20397828746076,
            "unit": "iter/sec",
            "range": "stddev: 0.000049979349311382686",
            "extra": "mean: 2.2162925154061983 msec\nrounds: 357"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 305.553309627205,
            "unit": "iter/sec",
            "range": "stddev: 0.00005496791657075343",
            "extra": "mean: 3.27275132846725 msec\nrounds: 274"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 888.522014528289,
            "unit": "iter/sec",
            "range": "stddev: 0.000053863712065478435",
            "extra": "mean: 1.1254645170844686 msec\nrounds: 878"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2240.255077535385,
            "unit": "iter/sec",
            "range": "stddev: 0.0009322721337933743",
            "extra": "mean: 446.37774065449247 usec\nrounds: 856"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 11.39650766359377,
            "unit": "iter/sec",
            "range": "stddev: 0.008942796430753224",
            "extra": "mean: 87.74617887499936 msec\nrounds: 8"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 36994.967577225885,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029133543468806103",
            "extra": "mean: 27.03070351156627 usec\nrounds: 5781"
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
        "date": 1798793552369,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 352.27307030279377,
            "unit": "iter/sec",
            "range": "stddev: 0.00014771963722127202",
            "extra": "mean: 2.8387069131922495 msec\nrounds: 288"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 239.4854947054501,
            "unit": "iter/sec",
            "range": "stddev: 0.00005987082546061571",
            "extra": "mean: 4.175618240386241 msec\nrounds: 208"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 755.9997130629889,
            "unit": "iter/sec",
            "range": "stddev: 0.000039200475768000535",
            "extra": "mean: 1.3227518247968981 msec\nrounds: 742"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 2950.5138766493446,
            "unit": "iter/sec",
            "range": "stddev: 0.00022128824784887607",
            "extra": "mean: 338.9240118184489 usec\nrounds: 1100"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 15.300989287142285,
            "unit": "iter/sec",
            "range": "stddev: 0.0009786112686191678",
            "extra": "mean: 65.3552513000136 msec\nrounds: 10"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 32043.797712889576,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024497339066248295",
            "extra": "mean: 31.20728725602182 usec\nrounds: 6301"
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
        "date": 1798877866387,
        "tool": "pytest",
        "benches": [
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_db_serialization",
            "value": 456.49214067806184,
            "unit": "iter/sec",
            "range": "stddev: 0.00005379241220224296",
            "extra": "mean: 2.190618218562592 msec\nrounds: 334"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_history_event_api_serialization",
            "value": 313.6677207257933,
            "unit": "iter/sec",
            "range": "stddev: 0.000029527360236206432",
            "extra": "mean: 3.1880870549449836 msec\nrounds: 273"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_fval_arithmetic",
            "value": 974.6375091944549,
            "unit": "iter/sec",
            "range": "stddev: 0.00004909083441904159",
            "extra": "mean: 1.0260224858640083 msec\nrounds: 955"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_redecode_delete_customized_lookup",
            "value": 1848.5376407134981,
            "unit": "iter/sec",
            "range": "stddev: 0.00552946438187938",
            "extra": "mean: 540.9681566527476 usec\nrounds: 932"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_transaction_decoding[ethereum_accounts0]",
            "value": 6.785998257525342,
            "unit": "iter/sec",
            "range": "stddev: 0.05819915473731683",
            "extra": "mean: 147.3622541666657 msec\nrounds: 6"
          },
          {
            "name": "rotkehlchen/tests/benchmarks/test_hot_paths.py::test_events_filter_query_construction",
            "value": 41675.72846918024,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018870004151819416",
            "extra": "mean: 23.9947815366806 usec\nrounds: 6976"
          }
        ]
      }
    ]
  }
}