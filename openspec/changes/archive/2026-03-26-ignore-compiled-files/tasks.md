## 1. Extend Directory Blocklist

- [x] 1.1 Add Java output directories to the `BLOCKED_DIRS` set: `target`, `build`, `out`, `.gradle`, `.mvn`
- [x] 1.2 Add Python output directories to the `BLOCKED_DIRS` set: `__pycache__`, `dist`
- [x] 1.3 Add `.egg-info` suffix matching to the directory skip logic (match any dir name ending in `.egg-info`)
- [x] 1.4 Ensure all directory name comparisons are case-insensitive (normalize to lowercase before matching)

## 2. Extend File Extension Blocklist

- [x] 2.1 Add Java bytecode extension to the `BLOCKED_EXTENSIONS` set: `.class`
- [x] 2.2 Add Python bytecode extensions to the `BLOCKED_EXTENSIONS` set: `.pyc`, `.pyo`, `.pyd`
- [x] 2.3 Ensure extension matching is case-insensitive

## 3. Verification

- [x] 3.1 Manually verify that scanning a Java Maven/Gradle project skips `target/` and `build/` directories and excludes `.class` files from results
- [x] 3.2 Manually verify that scanning a Python project skips `__pycache__/` and excludes `.pyc` files from results
