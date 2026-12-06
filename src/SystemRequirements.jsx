import React from 'react';
import {Monitor, Smartphone} from 'lucide-react';

const profiles = [
 {id:'pc',name:'Windows PC',Icon:Monitor,note:'Planned full-game release on Microsoft Store and Steam. The Windows Nightfall demo is available now through Microsoft Store.',tiers:[
  {name:'Minimum target',preset:'Performance · 720p target',specs:[['OS','Windows 10 / 11, 64-bit'],['Processor','Intel Core i3-8100 / AMD Ryzen 3 1200'],['Memory','8 GB RAM'],['Graphics','Dedicated GPU with 2 GB VRAM; DirectX 11 support'],['Storage','30 GB free space'],['Controls','Keyboard and mouse or compatible Xbox controller']]},
  {name:'Recommended target',preset:'Balanced · 1080p target',specs:[['OS','Windows 11, 64-bit'],['Processor','Intel Core i5-10400 / AMD Ryzen 5 3600'],['Memory','16 GB RAM'],['Graphics','NVIDIA RTX 2060 / AMD RX 6600 or better; DirectX 12 support'],['Storage','30 GB free space on an SSD'],['Controls','Keyboard and mouse or compatible Xbox controller']]}
 ]},
 {id:'android',name:'Android mobile',Icon:Smartphone,note:'The full game is coming to Android. An Android Nightfall demo APK is available now; the full mobile build is in private testing.',tiers:[
  {name:'Minimum target',preset:'Performance preset · 30 FPS target',specs:[['OS','Android 10 or newer, 64-bit'],['Processor','ARM64; MediaTek Dimensity 700 class'],['Memory','4 GB RAM'],['Graphics','Compatible Vulkan 1.1 or OpenGL ES 3.2 driver'],['Storage','12 GB free space for the full-game install and updates'],['Controls','Touchscreen; compatible Bluetooth gamepad support']]},
  {name:'Recommended target',preset:'Start in Performance; raise quality after testing',specs:[['OS','Android 13 or newer, 64-bit'],['Processor','Snapdragon 778G / Dimensity 1080 class or better'],['Memory','8 GB RAM'],['Graphics','Compatible Vulkan driver recommended'],['Storage','16 GB free space preferred'],['Controls','Touchscreen or compatible Bluetooth gamepad']]}
 ]}
];

export default function SystemRequirements(){
 return <section className="section system-requirements" id="system-requirements" aria-labelledby="requirements-title">
  <p className="eyebrow">FIND YOUR WAY TO PLAY</p><h2 id="requirements-title">READY FOR <em>YOUR SYSTEM.</em></h2>
  <p className="requirements-intro">PC at your desk. Android on the go. Find the hardware targets for your next trip into the dream.</p>
  <p className="requirements-status"><strong>Provisional full-game requirements.</strong> Minimum and recommended specs are development targets, subject to change as testing continues. They are not guaranteed performance results. Higher visual settings may need stronger hardware.</p>
  {profiles.map(({id,name,Icon,note,tiers})=><div className="requirements-platform" key={id}>
   <h3><Icon aria-hidden="true" size={28}/>{name}</h3><p>{note}</p>
   <div className="requirements-grid">{tiers.map(tier=><article className="requirements-card" key={tier.name} aria-label={name+' '+tier.name}>
    <h4>{tier.name}</h4><p className="requirements-preset">{tier.preset}</p>
    <dl>{tier.specs.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
   </article>)}</div>
  </div>)}
  <p className="requirements-evidence">Phone testing includes the REVVL 6 5G (TMAF035G) running Android 13. The full game has installed and is undergoing playtesting; sustained full-campaign performance and Bluetooth controller combinations are still being checked. The current private full-game APK is about 3.75 GB. This is separate from the smaller public Nightfall demo.</p>
 </section>;
}
