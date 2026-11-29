cd /Users/randynorman/bank-points; export QA_CACHE=/private/tmp/claude-501/assign_u34.json
for s in a29 a30 a31 a32 a33 a34; do
 echo "######## $s negative"; python3 tools/qa/wt_negative.py $s 2>&1 | tail -14
 echo "######## $s comments"; python3 tools/qa/wt_comments.py $s 2>&1 | tail -8
 echo "######## $s predict"; python3 tools/qa/wt_predict.py $s 2>&1 | tail -8
 echo "######## $s tryit"; python3 tools/qa/tryit_u4.py $s 2>&1 | tail -10
done
echo "######## tips"; python3 tools/qa/tips_audit.py 2>&1 | tail -10
echo WT_ALL_DONE
