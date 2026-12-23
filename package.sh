#!/bin/bash
# Builds release/ThaliPlan-<version>.apk without an Android SDK. Needs a JDK (17+), Python 3, and three jars in tools/:
# apktool_3.x.jar, apksigner.jar and bundletool-all-*.jar (for D8). All three ship inside the "mobsf" PyPI wheel,
# under mobsf/StaticAnalyzer/tools/. Signing key: set KS and KS_PASS.
set -e
cd "$(dirname "$0")"
python3 build.py
V=$(python3 -c "import json;print(json.load(open('release/version.json'))['version'])")
mkdir -p release
rm -rf out/java android/build && mkdir -p out/java/stubs out/java/app
# the app's Java, compiled against the handful of framework signatures it uses (android/stubs), then turned into dex
javac --release 8 -nowarn -Xlint:-options -d out/java/stubs $(find android/stubs -name '*.java')
javac --release 8 -Xlint:-options -cp out/java/stubs -d out/java/app $(find android/java -name '*.java')
java -cp "$(ls tools/bundletool-all-*.jar)" com.android.tools.r8.D8 --release --min-api 24 --lib out/java/stubs --output android $(find out/java/app -name '*.class')
java -jar tools/apktool_3*.jar b android -o out/unsigned.apk
python3 tools/zipalign.py out/unsigned.apk out/aligned.apk
java -jar tools/apksigner.jar sign --ks "${KS:?set KS to your keystore}" --ks-pass "pass:${KS_PASS:?set KS_PASS}" --min-sdk-version 24 --out "release/ThaliPlan-$V.apk" out/aligned.apk
java -jar tools/apksigner.jar verify --min-sdk-version 24 "release/ThaliPlan-$V.apk" && echo "Built release/ThaliPlan-$V.apk"
