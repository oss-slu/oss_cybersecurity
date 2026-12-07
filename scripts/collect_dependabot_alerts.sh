#!/bin/bash

ORG="oss-slu"

repos=(
  civickit
  CoreDesk
  cv_zebrafish
  dads
  DigitalBoneBox
  enroll-dash
  GradEval360
  lrda_mobile
  lrda_website
  material-derailleur
  MechatronicsVR
  mithridatium
  oss_dev_analytics
  oss-orb
  oss-slu.github.io
  pao_surgery_simulator
  PilotDataSynchronization
  repoexplorer
  SALTIFY
  shelter_volunteers
  TheHealthApp
  TULIP
)

mkdir -p output

for repo in "${repos[@]}"
do
  echo "Processing $repo"

  gh api \
    "repos/$ORG/$repo/dependabot/alerts" \
    > "output/${repo}_alerts.json" \
    2>/dev/null || echo "Unable to access alerts for $repo"
done

#Git is configured to convert LF line endings to Windows-style CRLF in the working copy; the file was still staged.

#Because this is a Bash script, LF is preferable. If you later see Bash errors involving \r, set the file’s line ending to LF in VS Code 
# and consider adding *.sh text eol=lf to the repository’s .gitattributes.