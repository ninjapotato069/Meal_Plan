#!/bin/bash
# Builds release/ThaliPlan-<version>.apk. Needs Java 17+, Python 3, and in tools/: apktool_3.x.jar, apksigner.jar
# (both ship inside the "mobsf" PyPI wheel under mobsf/StaticAnalyzer/tools/). Signing key: set KS, KS_PASS.
set -e
cd "$(dirname "$0")"
python3 build.py
V=$(python3 -c "import json;print(json.load(open('release/version.json'))['version'])")
mkdir -p out release
java -jar tools/apktool_3*.jar b android -o out/unsigned.apk
python3 tools/zipalign.py out/unsigned.apk out/aligned.apk
java -jar tools/apksigner.jar sign --ks "${KS:?set KS to your keystore}" --ks-pass "pass:${KS_PASS:?set KS_PASS}" --min-sdk-version 24 --out "release/ThaliPlan-$V.apk" out/aligned.apk
java -jar tools/apksigner.jar verify --min-sdk-version 24 "release/ThaliPlan-$V.apk" && echo "Built release/ThaliPlan-$V.apk"
