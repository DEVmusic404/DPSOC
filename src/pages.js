export const siteOrigin = 'https://www.devpoolsoundofcombat.com';
export const pages = [
 {id:'home',path:'/',label:'HOME',title:'DEVPOOL: Sound of Combat | Official PC & Android Game Site',heading:'DEVPOOL: Sound of Combat — Official Game Site',description:'Explore DEVPOOL: Sound of Combat. Meet 16 fighters, watch official gameplay and music-video cinematics, and try the Nightfall demo. Coming to Microsoft Store and Steam for PC, and to Android mobile.'},
 {id:'game',path:'/game/',label:'THE GAME',title:'The Game | DEVPOOL: Sound of Combat',heading:'The Game — DEVPOOL: Sound of Combat',description:'Discover the cinematic action adventure, story exploration and one-on-one arena combat of DEVPOOL: Sound of Combat from DEV Studios. Compare provisional PC and Android system requirements.'},
 {id:'fighters',path:'/fighters/',label:'FIGHTERS',title:'Fighters & Character Roster | DEVPOOL: Sound of Combat',heading:'The Fighters of DEVPOOL: Sound of Combat',description:'Explore all 16 DEVPOOL fighters with animated character showcases, including DEV 404, Aurelia, Sandman, Knightmare and the Null Director.'},
 {id:'worlds',path:'/worlds/',label:'THE WORLDS',title:'The Worlds & Arenas | DEVPOOL: Sound of Combat',heading:'The Worlds of DEVPOOL: Sound of Combat',description:'Explore nine DEVPOOL arena settings, from moonlit Nightfall and Fractured City to Puppet Theatre, Josh Labs and the Final Dream.'},
 {id:'watch',path:'/watch/',label:'WATCH',title:'Watch & Listen: Gameplay, Films and Album | DEVPOOL',heading:'Watch DEVPOOL Gameplay, Cinematics and the Official Album',description:'Listen to the official DEVPOOL: Sound of Combat album, watch the gameplay preview and explore The Null Director and Night Fall music-video cinematics.'},
 {id:'demo',path:'/demo/',label:'DEMO',title:'Windows Demo & Android Test Download | DEVPOOL: Sound of Combat',heading:'Play the DEVPOOL Nightfall Demo',description:'Get the DEVPOOL Windows PC demo or Android test APK. Watch the opening film, explore Nightfall, face Knightmare and Sandman, and complete the first chapter.'},
 {id:'privacy',path:'/privacy/',label:'PRIVACY',footerOnly:true,title:'Privacy Policy | DEVPOOL: Sound of Combat',heading:'DEVPOOL Privacy Policy',description:'Privacy information for the DEVPOOL website and Windows Nightfall demo, including local saves, third-party services and support contact details.'},
 {id:'support',path:'/support/',label:'SUPPORT',footerOnly:true,title:'Support & Contact | DEVPOOL: Sound of Combat',heading:'DEVPOOL Support and Contact',description:'Contact DEV Studios for DEVPOOL demo support, report a bug, or ask a privacy question. Email DEVMUSIC404@GMAIL.COM.'},
];
export const notFoundPage = {id:'not-found',path:'/404.html',title:'Page Not Found | DEVPOOL: Sound of Combat',heading:'Lost in the dream?',description:'Return to the official DEVPOOL game hub.'};
export function pageForPath(pathname='/') {
 const path=pathname.replace(/\/index\.html$/,'/').replace(/\/+$/,'') || '/';
 return pages.find(page=>(page.path.replace(/\/+$/,'')||'/')===path) || notFoundPage;
}
