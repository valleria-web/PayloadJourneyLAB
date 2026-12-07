const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert=require('assert/strict'),fs=require('fs');
const dir='docs/dev/evidence/hki-economics-grant',origin='http://127.0.0.1:3217';
const targets=['/papers/the-economics-of-human-knowledge-incorporation','/papers/hki/research-grant-proposal'];
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--in-process-gpu']});const results=[];
try {for(const width of [1440,390,320]){
 const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route('**/*googletagmanager.com/**',r=>r.abort());
 for(const [i,target] of targets.entries()){
  await page.goto(origin,{waitUntil:'networkidle'});
  if(width<1024)await page.getByRole('button',{name:'Abrir navegação'}).click();
  await page.locator('a[href="/papers"]:visible').first().click();await page.waitForURL('**/papers');
  assert.equal(await page.locator('#hki article').count(),6);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  if(i===0&&width!==320)await page.screenshot({path:`${dir}/papers-${width}.png`,fullPage:true});
  await page.locator(`a[href="${target}"]`).click();await page.waitForURL('**'+target);
  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  if(width!==320)await page.screenshot({path:`${dir}/${i===0?'economics':'grant'}-${width}.png`});
  if(i===1&&width!==320){await page.locator('#budget').scrollIntoViewIfNeeded();await page.screenshot({path:`${dir}/grant-budget-${width}.png`});}
  await page.goto(origin+'/papers/the-human-knowledge-incorporation-society');
  await page.locator(`aside[aria-labelledby="hki-collection-title"] a[href="${target}"]`).focus();
  await Promise.all([page.waitForURL('**'+target),page.keyboard.press('Enter')]);
 }
 assert.deepEqual(errors,[]);results.push({width,cards:6,journeys:4,keyboardNavigation:'passed',overflow:false,pageErrors:errors});await page.close();console.log('Passed width '+width);
}fs.writeFileSync(dir+'/browser.json',JSON.stringify(results,null,2)+'\n');}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
