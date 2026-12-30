/* Synthetic incident triage prototype. Nothing executes remotely. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.IncidentLab=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const kb={
 'api-error':{team:'Application support',runbook:['Check service health and recent deploys.','Inspect sampled error logs for request IDs and failing endpoints.','Compare affected routes with the baseline.','Escalate to the service owner before rollback or config changes.'],signals:['HTTP 5xx spike','Deployment correlation']},
 'latency':{team:'Platform / application support',runbook:['Inspect latency percentiles and request volume.','Check database query duration and upstream dependency health.','Compare resource saturation and deploy history.','Ask the service owner to approve any remediation.'],signals:['High p95 latency','Dependency saturation']},
 'data-quality':{team:'Data operations',runbook:['Validate schema and mandatory fields against the contract.','Sample failing rows using synthetic data.','Check upstream changes and duplicate keys.','Quarantine invalid records only with authorized owner approval.'],signals:['Missing values','Schema drift / duplicates']},
 'network':{team:'Infrastructure support',runbook:['Confirm impact scope and service reachability.','Check DNS resolution and connectivity with approved diagnostics.','Review known status alerts and firewall change records.','Escalate network changes to the authorized infrastructure team.'],signals:['Connectivity failures','DNS / routing symptoms']}
 };
 function triage(input){
  if(!input||!Object.hasOwn(kb,input.category))return {ok:false,message:'Choose a supported incident category.'};
  const percent=Number(input.affected),duration=Number(input.duration);
  if(input.affected===''||input.duration===''||!Number.isFinite(percent)||percent<0||percent>100||!Number.isFinite(duration)||duration<0||!['production','test'].includes(input.environment))return {ok:false,message:'Supply an impact percentage from 0 to 100, nonnegative duration and valid environment.'};
  const topic=kb[input.category]; const critical=input.environment==='production'&&(percent>=50||percent>=20&&duration>=30),high=input.environment==='production'&&(percent>=10||duration>=60);
  const severity=critical?'SEV1':high?'SEV2':input.environment==='production'?'SEV3':'SEV4';
  const evidence=String(input.evidence||'').trim().slice(0,2000); 
  return {ok:true,category:input.category,severity,team:topic.team,summary:evidence||'No supporting evidence entered.',signals:topic.signals.slice(),steps:topic.runbook.slice(),review:'Human approval required; no automated remediation or external connections.',trace:['Validate structured inputs','Retrieve matching synthetic runbook','Score impact and duration','Evaluate safety and route to human owner']};
 }
 return {triage};
});
