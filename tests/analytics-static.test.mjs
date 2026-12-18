import test from 'node:test'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'
import {journeyScript} from '../lib/analytics-journey.ts'

function click(production,href){
 const window={location:new URL(href)}
 const listeners=[]
 const document={cookie:'',addEventListener:(type,fn)=>listeners.push(fn)}
 class Element{
  constructor(url){this.href=url}
  closest(sel){return sel==='a[href]'?this:null}
  getAttribute(){return 'hero'}
 }
 const source=journeyScript('rec.united-studio.com','rec',production)
 const context={window,document,URL,URLSearchParams,Element}
 runInNewContext(source,context)
 runInNewContext(source,context)
 assert.equal(listeners.length,1)
 const a=new Element('https://reserve.united-studio.com/')
 for(const target of [a,a,new Element('https://page.line.me/568repew')])listeners[0]({target})
 assert.equal(window.location.href,href)
 assert.equal(a.href,'https://reserve.united-studio.com/')
 return window.dataLayer??[]
}
test('single booking event, LINE handled separately by GTM, no campaign data in payload',()=>{
 const events=click(true,'https://rec.united-studio.com/?utm_source=test&gclid=mock&gbraid=mock&wbraid=mock')
 assert.equal(events.length,1)
 assert.equal(events[0][1],'booking_link_click')
 assert.equal(events[0][2].send_to,'G-PPENCNYR54')
 assert.doesNotMatch(JSON.stringify(events),/mock|gclid|gbraid|wbraid|utm_/)
})
test('no collection in non-production, preview or sensitive routes',()=>{
 for(const u of ['https://rec.united-studio.com/?usi_analytics_test=1','https://rec.united-studio.com/?token=mock','https://example.test/','http://localhost/'])assert.equal(click(true,u).length,0)
 assert.equal(click(false,'https://rec.united-studio.com/').length,0)
})
