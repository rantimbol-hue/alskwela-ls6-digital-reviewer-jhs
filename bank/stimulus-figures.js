/* JHS LS6 Digital Citizenship stimuli v4.3.0. Original classroom facsimiles, never live messages.
   Draw in the common 320-unit coordinate space used by SVG and the study PDF. */
globalThis.ls6Figures = (() => {
  const figures=new Map();
  const navy='#153456', teal='#076963', rust='#9C3827', gold='#FFCF60', white='#FFFFFF',
        sky='#E5F2FC', mint='#DDF4EC', cream='#FFF2CE', ink='#172E42', slate='#54667B';
  const add=(n,height,description,draw)=>figures.set('LS6-JHS-'+String(n).padStart(3,'0'),{width:320,height,description,draw});
  // Approximate Arial advances also leave room for the PDF's Helvetica.
  function wrap(value,size,bold){
    const span=s=>[...s].reduce((sum,c)=>sum+(' ilI.,:;!\'|'.includes(c)?.29:'ftjr()/-'.includes(c)?.37:'MWmw%@'.includes(c)?.91:/[A-Z]/.test(c)?.7:bold?.6:.55),0)*size;
    const rows=[''];
    for(const word of value.split(' ')){
      const next=(rows.at(-1)+' '+word).trim();
      if(span(next)>247)rows.push(word);
      else rows[rows.length-1]=next;
    }
    return rows;
  }
  function banner(g,title,c){
    g.box(0,0,320,36,c);
    g.label(title,12,24,15,true,white);
    g.label('SAMPLE',260,23,12,true,gold);
  }
  const sea='#80C9E5', blue='#146196', stone='#526782', earth='#915435',leaf='#458336';
  const pts=s=>s.split(' ').map(p=>p.split(',').map(Number));
  function diagram(n,title,alt,caption,draw,h=165){
    const rows=caption?wrap(caption,15,false):[];
    add(n,h+44+rows.length*20,['Sample',title,alt,caption].filter(Boolean).join('. '),g=>{
      banner(g,title,navy);
      g.box(0,36,320,h,sky);
      const box=(x,y,w,d,c)=>g.box(x,y+36,w,d,c);
      const txt=(s,x,y,size=15,c=ink,b=true)=>g.label(s,x,y+36,size,b,c);
      const path=(p,c=ink,w=2,fill)=>g.path((typeof p==='string'?pts(p):p).map(([x,y])=>[x,y+36]),fill?{fill,closed:true}:{stroke:c,weight:w});
      const poly=(p,c)=>path(p,null,0,c);
      const oval=(x,y,a,b,c,s)=>g.path(Array.from({length:36},(_,i)=>[x+a*Math.cos(i*Math.PI/18),y+36+b*Math.sin(i*Math.PI/18)]),{...(c?{fill:c}:{}),...(s?{stroke:s,weight:2}:{}),closed:true});
      const disc=(x,y,r,c)=>oval(x,y,r,r,c);
      const arrow=(x,y,u,v,c=navy,w=3)=>{
        const t=Math.atan2(v-y,u-x),a=Math.cos(t),b=Math.sin(t),k=w+6;
        path([[x,y],[u-k*a/2,v-k*b/2]],c,w);
        poly([[u,v],[u-k*a+k*b*.65,v-k*b-k*a*.65],[u-k*a-k*b*.65,v-k*b+k*a*.65]],c);
      };
      draw({box,txt,path,poly,oval,disc,arrow});
      rows.forEach((s,i)=>g.label(s,12,h+55+i*20,15,false,ink));
    });
  }
  function table(n,title,heads,rows,foot=''){
    const h=38*(rows.length+1)+6;
    diagram(n,title,[heads,...rows].map(r=>r.join(', ')).join('. '),foot,({box,txt})=>{
      [heads,...rows].forEach(([a,b],i)=>{
        box(0,3+i*38,320,37,i?(i%2?white:sky):teal);
        txt(a,10,27+i*38,15,i?ink:white,!i);txt(b,169,27+i*38,15,i?ink:white,!i);
      });
    },h);
  }


  // Short extracts and inert forms. Sample names, dates and amounts are fictional.
  function sheet(n,title,lines,chat=false){
    const data=lines.split('|').map(line=>{
      const [label,...body]=line.split('~');
      return {label,rows:wrap(body.join(' '),16,false)};
    });
    const height=data.reduce((h,r)=>h+41+r.rows.length*20,42);
    add(n,height,'Sample '+title+'. '+lines.replaceAll('~',': ').replaceAll('|','. '),g=>{
      banner(g,title,chat?teal:navy);
      g.box(0,36,320,height-36,chat?sky:cream);
      let y=42;
      data.forEach(({label,rows},i)=>{
        const x=chat?(i%2?30:7):7;
        const h=35+20*rows.length;
        g.box(x,y,chat?283:306,h,i%2&&chat?mint:white);
        g.box(x,y,4,h,i%2?rust:teal);
        g.label(label,x+13,y+19,14,true,i%2?rust:teal);
        rows.forEach((s,j)=>g.label(s,x+13,y+40+j*20,16,false,ink));
        y+=h+6;
      });
    });
  }
  const chat=(n,title,lines)=>sheet(n,title,lines,true);
  function chart(n,title,a,b,rows,foot){
    table(n,title,[a,b],rows.split('|').map(s=>s.split('~')),foot);
  }

  // Shared drawing primitives for static, offline screens. No field collects input.
  function photo(g,x,y,w,h,kind='hills',variant=0){
    const {box,disc,poly,oval,path}=g;
    box(x,y,w,h,kind==='hills'?sea:cream);
    const at=pts=>pts.map(([u,v])=>[x+w*u,y+h*v]);
    if(kind==='hills'){
      disc(x+w*(.76-.2*variant),y+h*.26,Math.min(w,h)*.15,gold);
      poly(at([[0,.7],[.3+.18*variant,.19],[.72,.87],[.86,.5],[1,.7],[1,1],[0,1]]),teal);
      poly(at([[0,.65],[.58,.75],[1,.59],[1,1],[0,1]]),leaf);
    }else if(kind==='bread'){
      oval(x+.5*w,y+.55*h,.44*w,.31*h,earth);
      for(let i=0;i<3;i++)path(at([[.26+i*.19,.36],[.35+i*.19,.54]]),cream,3);
    }else{
      for(let i=0;i<3-variant;i++){
        const u=x+(.5+(i-1+variant/2)*.23)*w,v=y+h*(i===1?.4:.64);
        disc(u,v,Math.min(w,h)*.22,variant===1?earth:rust);oval(u+4,v-h*.18,7,4,leaf);
      }
    }
  }
  function screen(g,x,y,w,h){
    g.box(x,y,w,h,navy);g.box(x+5,y+5,w-10,h-20,white);g.box(x+w/2-11,y+h-9,22,3,white);
  }
  function doc(g,x,y,w,h,title){
    g.box(x,y,w,h,white);g.box(x,y,w,5,teal);
    g.txt(title,x+9,y+25,14);
    for(let j=35;j<h-6;j+=10)g.box(x+10,y+j,w-(j%3?20:39),3,'#A2B7CA');
  }
  function files(n,title,rows,foot=''){
    const items=rows.split('|');
    diagram(n,title,items.join('. '),foot,g=>items.forEach((r,i)=>{
      const y=i*43+4;
      g.box(6,y,308,41,white);g.box(16,y+7,22,27,teal);
      g.poly([[30,y+7],[38,y+15],[30,y+15]],sky);
      g.box(20,y+20,13,2,white);g.box(20,y+26,9,2,white);
      g.txt(r,49,y+26,15,ink,false);
    }),items.length*43+7);
  }
  function sharing(n,file,who,task){
    diagram(n,'Share / '+file,who+'. Access level not selected.',task,g=>{
      g.box(6,6,308,98,white);g.txt('People',18,28,14,slate);
      g.disc(35,65,18,mint);g.disc(35,60,5,teal);g.oval(35,72,9,5,teal);
      g.txt(who,61,70,15);g.box(179,44,120,40,sky);
      g.txt('Choose',191,69,15,navy);g.poly('273,60 286,60 279,68',navy);
    },111);
  }
  function email(n,title,lines,foot=''){
    const rows=lines.split('|').map(r=>r.split('~'));
    diagram(n,title,rows.map(r=>r.join(' ')).join('. '),foot,g=>{
      rows.forEach(([k,v],i)=>{
        g.box(6,5+i*36,308,35,white);
        g.txt(k,14,28+i*36,14,teal);g.txt(v,92,28+i*36,15,ink,false);
      });
      const y=rows.length*36+6;
      g.box(6,y,308,39,mint);g.txt(title.includes('Inbox')?'Reply':'Draft',16,y+25,15,teal);
      g.disc(287,y+20,2,teal);g.disc(295,y+20,2,teal);g.disc(303,y+20,2,teal);
    },rows.length*36+51);
  }
  function call(n,title,task,people=['You','Host']){
    diagram(n,title,people.join(' and ')+'. Toolbar with microphone, camera, display and chat symbols.',task,g=>{
      people.forEach((s,i)=>{
        const x=7+i*156;
        g.box(x,6,150,100,i?teal:stone);g.disc(x+75,37,17,cream);g.oval(x+75,68,33,18,cream);
        g.box(x,78,150,28,navy);g.txt(s,x+11,97,14,white);
      });
      g.box(7,110,306,49,white);
      g.oval(50,129,5,10,navy);g.path('40,128 40,135 45,140 55,140 60,135 60,128',navy);g.box(49,140,3,8,navy);
      g.box(102,124,24,20,navy);g.poly('128,130 138,124 138,144 128,138',navy);
      g.box(181,121,32,25,navy);g.box(184,124,26,19,white);g.arrow(197,141,197,126,teal,2);
      g.box(251,123,31,19,navy);g.poly('256,140 256,149 267,140',navy);g.box(257,131,18,2,white);
    },165);
  }
  function wave(g,y,h,c){
    for(let i=0;i<53;i++){
      const v=3+h*Math.abs(Math.sin(.34*i)*Math.cos(i*.78));
      g.box(85+i*4,y-v/2,3,v,c);
    }
  }
  function blankSite(n,title,foot){
    diagram(n,'Website draft',title+'. Empty content blocks.',foot,g=>{
      g.box(7,6,306,138,white);g.box(7,6,306,28,stone);g.txt('Draft   /   Preview',17,25,14,white);
      g.txt(title,16,59,18);g.box(17,71,286,28,sky);g.box(17,107,137,27,mint);g.box(163,107,140,27,mint);
    },151);
  }
  function transfer(n,toPhone,foot){
    diagram(n,'File transfer',toPhone?'Module.pdf moves from a website to a phone.':'Worksheet.pdf moves from a phone to cloud storage.',foot,g=>{
      screen(g,16,12,85,122);doc(g,24,29,69,71,'PDF');
      if(toPhone){
        g.box(191,16,122,110,white);g.box(191,16,122,26,navy);g.txt('Website',219,34,14,white);g.txt('Module.pdf',210,83);
        g.arrow(180,70,112,70);
      }else{
        g.disc(221,68,29,sea);g.disc(255,50,39,sea);g.disc(283,68,29,sea);g.box(218,61,67,36,sea);
        g.txt('Cloud',229,71);g.txt('Worksheet.pdf',202,121,14);
        g.arrow(112,70,180,70);
      }
      g.txt('Phone',35,155);
    },164);
  }
  function webSearch(n,goal,query='',title='Web search'){
    diagram(n,title,query||'Empty search field.',goal,g=>{
      g.box(8,14,304,49,white);g.oval(33,35,9,9,null,navy);g.path('40,42 49,51',navy,3);
      g.txt(query||'|',58,44,16,ink,false);
    },77);
  }
  diagram(1,'Application portal','Resume.pages selected. File type not accepted.','',g=>{
    g.box(7,7,306,123,white);g.txt('Attach résumé',20,34,17);g.box(19,47,281,35,sky);g.txt('Resume.pages',29,70,15,ink,false);
    g.disc(31,105,11,rust);g.txt('!',29,111,17,white);g.txt('File type not accepted',52,111,16,rust);
  },138);
  diagram(2,'Print preview','The invitation extends past the right edge of the sheet.','Fit the invitation on the specified sheet.',g=>{
    g.box(70,5,148,166,white);g.box(81,39,184,93,teal);g.txt('YOU ARE INVITED',96,76,16,white);g.txt('ALS gathering',111,104,16,gold);
    for(let y=8;y<169;y+=11)if(y<60||y>110)g.box(217,y,2,6,rust);
    g.txt('Sheet',119,158,14);
  },178);
  chat(3,'Unknown AI chatbot','You~My personal medical information|Upload complete~Health-record.pdf  [details hidden]');
  sheet(4,'New business post','Home bakery~Share our products online.|Post draft~______________________');
  diagram(5,'Shared survey sheet','Columns A and B contain responses. B4 contains the formula SUM of B2 through B3.','The teacher shares the survey with learners.',g=>{
    [['','A','B'],['1','Group','Responses'],['2','East','12'],['3','West','18'],['4','Total','=SUM(B2:B3)']].forEach((r,i)=>r.forEach((v,j)=>{
      const x=[4,42,165][j];g.box(x,4+i*30,[37,122,150][j],29,i&&j?white:teal);g.txt(v,x+10,24+i*30,15,i&&j?ink:white,!i||!j);
    }));
  },158);
  email(6,'New email / Mika','_____~[address]|Subject~Learning activity|Attached~Activity.pdf','Mika is writing to her teacher.');
  diagram(7,'My profile','Profile details are visible to everyone. Personal information is masked.','I want fewer people to see my personal details.',g=>{
    g.box(7,7,306,112,white);g.disc(47,47,27,mint);g.disc(47,40,9,teal);g.oval(47,61,16,9,teal);
    g.txt('My details',88,38,17);g.txt('Visible to everyone',88,63,15,stone);g.txt('Phone    09** *** ****',21,101);
  },126);
  chat(8,'Class group','Monday / to a classmate~Nobody wants you here.|Tuesday / same classmate~Leave our group. We will keep bothering you.');
  diagram(9,'Online learning','A phone beside a link to an online module.','Open the website on the phone.',g=>{
    screen(g,23,8,84,131);g.box(122,37,186,66,white);g.txt('Online module',137,62);g.txt('class.invalid/unit',137,87,15,teal);
  },148);
  diagram(10,'Class portal','Upload complete. Progress 100 percent.','',g=>{
    g.box(7,7,306,90,white);g.txt('Upload complete',19,37,17);g.txt('100%',246,37);g.box(20,56,278,13,teal);
  },104);
  chat(11,'Public profile / memories','Three years ago / Public~[Embarrassing post hidden]|Job seeker~I had forgotten these old posts were public.');
  chat(12,'Community discussion','Resident A~The new route is a terrible idea!|Resident B~You never listen to our concerns!');
  function portal(n,title,heading,body,foot){
    diagram(n,title,'Blue banner with a building icon. Public services. '+heading+'. '+body,foot,g=>{
      g.box(6,7,308,151,white);g.box(6,7,308,55,blue);
      g.poly('17,27 36,14 55,27',white);
      for(let x of [22,33,44])g.box(x,30,5,17,white);
      g.box(17,50,38,3,white);g.txt('PUBLIC SERVICES',69,41,18,white);
      g.box(6,62,308,4,gold);g.txt(heading,19,93,17);g.txt(body,19,120,15,ink,false);
      g.box(19,136,202,5,sky);g.box(19,146,160,5,sky);
    },165);
  }
  portal(13,'Government website','Local service directory','Office hours and locations','Save this trusted government page for a later visit.');
  call(14,'Job interview / lobby','You are about to join.', ['You','Interviewer']);
  diagram(15,'ALS website / options','Two ready-made page designs with different image and text areas.','The class wants a simple site with ready-made layouts.',g=>{
    for(let x of [9,166]){
      g.box(x,9,145,115,white);g.box(x,9,145,22,teal);
      photo(g,x+7,39,x===9?131:58,48);
      for(let i=0;i<3;i++)g.box(x+(x===9?7:71),(x===9?94:44)+i*9,x===9?130:66,4,stone);
    }
  },132);
  diagram(16,'Video timeline','One 30-second clip. The first ten seconds are unwanted.','Remove the first ten seconds.',g=>{
    for(let i=0;i<6;i++)photo(g,10+50*i,41,49,48);
    for(let i=0;i<4;i++){g.txt('0:'+['00','10','20','30'][i],8+i*92,27,14);g.box(10+i*99,31,2,8,ink)}
    g.box(10,93,100,7,rust);g.txt('Unwanted',21,121,15,rust);
  },134);
  chat(17,'Application inbox','Employer~Please tailor your résumé to our stock clerk position.|Role~Count supplies and maintain records.');
  chat(18,'Business page / public','Customer~I ordered two packs and only got one. I am really upset!');
  chart(19,'Barangay expense log','Month','Expenses','January~PHP 4,200|February~PHP 3,800|March~PHP 4,500','Find the total and make a chart.');
  chart(20,'Shared drafts','Member','Access','Project lead~Owner|Current member~Editor|Former member~Editor','The former member has left the project.');
  diagram(21,'Community site / photos','Three local photos with large file sizes.','Photos added to the community website.',g=>{
    for(let i=0;i<3;i++){photo(g,7+103*i,7,99,81,['hills','fruit','bread'][i]);g.txt(['8 MB','6 MB','9 MB'][i],36+103*i,112)}
  },125);
  webSearch(22,'Find the official scholarship application.');
  diagram(23,'Application letter','A draft application letter on a computer screen.','',g=>{
    screen(g,25,6,270,141);doc(g,45,17,230,104,'Dear Hiring Manager,');g.box(130,146,60,12,navy);
  },164);
  chat(24,'Project chat','Peer~Can I have our teammate’s account password to submit the group work?');
  diagram(25,'Outside the learning center','An unmarked USB flash drive lies on the pavement.','You find this unknown USB drive outside.',g=>{
    g.box(0,0,320,44,stone);g.txt('ALS LEARNING CENTER',70,28,16,white);g.box(0,44,320,99,'#D3DAE0');
    g.box(80,73,120,47,teal);g.oval(80,96,14,23,teal);g.box(200,77,51,39,stone);g.box(222,82,13,10,ink);g.box(222,101,13,10,ink);
  },143);
  files(26,'Select assessment','Assessment.pdf|Assessment (1).pdf|Assessment-copy.pdf','Choose the completed assessment.');
  chat(27,'History question','Chatbot~The event took place in 1932.|Class archive~The same event took place in 1923. The chatbot date is incorrect.');
  diagram(28,'Tarpaulin order','A small image will be printed on a large banner.','The design is for a large outdoor print.',g=>{
    photo(g,8,54,56,38);g.arrow(72,72,110,72);photo(g,120,12,190,120);g.txt('File',20,115);g.txt('Print',195,153);
  },163);
  chat(29,'Private message','Unknown sender~Pay me or I will release your private photos.');
  sheet(30,'ALS poster / planning','Design brief~Prepare a digital poster for the class.|Materials to choose~Images and typefaces');
  diagram(31,'Local farming practices','A draft presentation about local farming. The next slide is blank.','',g=>{
    g.box(5,5,75,139,stone);photo(g,11,13,63,47);g.box(11,69,63,46,white);g.box(87,5,227,139,white);
    g.txt('Local farming practices',105,34);land(g,119,52);
    function land(g,x,y){for(let i=0;i<5;i++){const a=x+i*36;g.path([[a,119],[a,78]],leaf,4);g.oval(a-7,y+33,10,5,teal);g.oval(a+7,y+47,10,5,leaf)}}
  },150);
  diagram(32,'Two ads / same product','Two bread ads show the same price. The layouts differ.','',g=>{
    g.box(6,7,150,159,white);g.box(164,7,150,159,teal);
    g.txt('Fresh loaf',40,33,17);photo(g,14,44,134,72,'bread');g.txt('PHP 65',52,144);
    photo(g,173,15,132,72,'bread');g.txt('Fresh loaf',198,115,17,white);g.txt('PHP 65',210,144,15,white);
    g.txt('1',77,188);g.txt('2',232,188);
  },197);
  chat(33,'Business inquiry','Client~We need digital photos of our products and posters to advertise them.');
  chart(34,'Connection status','Item','Status','Wi-Fi password~Correct|Network adapter~Disabled');
  call(35,'Class meeting / REC','This recording is for class review.');
  transfer(36,false,'A learner sends a worksheet to cloud storage.');
  sheet(37,'Posted in public','Private class folder~[Link disabled in this sample]|Current access~Anyone with the link can edit.|Owner’s note~I posted this by mistake.');
  diagram(38,'Website / final draft','Barangay information site with a park image, office hours and a link to events.','The barangay site is about to go live.',g=>{
    g.box(6,5,308,152,white);g.box(6,5,308,32,teal);g.txt('Barangay information',15,27,16,white);
    photo(g,15,46,290,56);g.txt('Office hours',17,124);g.txt('8 am to 5 pm',178,124,15,ink,false);
    g.txt('Upcoming events',17,147,15,blue);g.box(17,150,125,1,blue);
  },163);
  diagram(39,'Phone / storage','900 MB available. The online video is 1.4 GB.','You want to save the video.',g=>{
    g.box(6,6,308,112,white);g.txt('900 MB available',18,34);g.box(18,48,284,12,sky);g.box(18,48,266,12,teal);
    g.txt('Video.mp4',18,93);g.txt('1.4 GB',237,93);
  },125);
  function permissions(n,title,names,foot){
    diagram(n,title,names.join(', '),foot,g=>{
      names.forEach((name,i)=>{
        g.box(7,5+35*i,306,34,white);g.box(18,13+35*i,18,18,slate);g.box(20,15+35*i,14,14,white);
        g.txt(name,49,28+35*i,15,ink,false);
      });
    },names.length*35+10);
  }
  permissions(40,'Unknown app / request',['Contacts','Camera','Microphone','Location'],'The app is asking for access.');

  email(41,'New email','To~Hiring manager|Subject~________________|Message~________________','Write a formal email to a potential employer.');
  sharing(42,'Reading file','Class','The teacher wants the class to read the file without editing.');
  chat(43,'Research notes','AI reference~Rivera, J. (2024). City Learning. Example Review, 12(2), 31.|Library search~No matching publication found.');
  diagram(44,'Farm stand / new post','A tomato harvest and an empty caption area.','Promote the harvest on social media.',g=>{
    photo(g,8,8,304,98,'fruit');g.box(8,106,304,42,white);g.txt('Write a caption ...',21,132,15,slate,false);
  },156);
  files(45,'Research folder','Research paper.docx|Research paper (1).docx','One copy is outdated.');
  diagram(46,'Barangay poster brief','A sample cleanup poster with a broom and a collection bag.','Make a poster for a barangay cleanup drive.',g=>{
    g.box(41,6,238,160,teal);g.txt('CLEANUP DAY',89,38,20,white);
    g.path('163,51 129,111',gold,6);g.poly('117,96 144,110 135,147 86,121',cream);g.path('108,103 141,121',rust,5);
    g.oval(196,119,31,28,navy);g.poly('182,77 209,77 202,90 220,108 171,108 190,90',navy);g.box(185,89,21,4,gold);
  },172);
  diagram(47,'Social poster / draft','A phone preview of a waste segregation poster. Text and scene overlap.','Draft for phone users.',g=>{
    screen(g,86,5,148,189);photo(g,91,10,138,169);
    for(let x of [105,165]){g.box(x,94,45,68,teal);g.box(x-4,85,53,9,navy)}
    g.txt('Sort your',112,70,18,ink);g.txt('waste',127,91,18,ink);g.txt('Separate items',102,123,16,ink);
  },200);
  blankSite(48,'ALS class','Include an introduction and contact details.');
  diagram(49,'Presentation timeline','Two clips meet at a boundary marked with a question mark.','',g=>{
    photo(g,9,9,149,95);photo(g,162,9,149,95,'fruit');
    g.box(9,104,149,32,teal);g.box(162,104,149,32,navy);g.txt('Clip A',53,126,15,white);g.txt('Clip B',218,126,15,white);
    g.disc(160,56,17,gold);g.txt('?',155,62,18);
  },145);
  diagram(50,'Certificate / task','A paper certificate needs to become an image file. The device is not shown.','',g=>{
    doc(g,7,13,120,102,'Certificate');g.disc(98,96,11,gold);
    g.arrow(135,66,182,66);screen(g,192,11,121,108);doc(g,202,21,101,74,'Certificate');
    g.txt('Printed',40,144);g.txt('Image file',216,144);
  },155);
  chart(51,'Cloud link / contacts','Learner','Private contact','Learner A~09** *** ****|Learner B~09** *** ****','Contact details masked in this sample.');
  chat(52,'Student team','Member 1~Can we edit the report at the same time?|Member 2~I need to work on the introduction while you write the results.');
  sheet(53,'Search results','Enrollment notice / school page~Enrollment opens on Monday.|Enrollment notice / repost~Enrollment opens on Wednesday.');
  diagram(54,'Tourism website','A wide tourism page extends beyond a narrow phone screen. The right part is cut off.','The site is for phone users.',g=>{
    screen(g,78,6,164,186);g.txt('Visit our town',92,34);photo(g,84,45,152,80);
    g.box(92,137,87,27,teal);g.txt('Places',111,156,14,white);
    g.box(187,137,50,27,stone);g.txt('Trav...',191,156,14,white);
  },200);
  webSearch(55,'Liza wants relevant web pages.','community gardening','Liza’s screen');
  diagram(56,'Public campaign video','Video track and empty music track.','Choose music for the public campaign.',g=>{
    g.txt('Video',9,46);photo(g,81,7,229,67);g.txt('Music',9,111);g.box(81,86,229,43,white);g.txt('+ Add track',147,113,15,teal);
  },139);
  chat(57,'Shop team','Owner~How can we tell how many viewers respond to our posts?');
  diagram(58,'Photo app / auto groups','The app has automatically placed pictures of landscapes together and fruit together.','Grouped automatically by subject.',g=>{
    for(let i=0;i<3;i++){photo(g,7+i*103,8,98,65,'hills',i);photo(g,7+i*103,101,98,65,'fruit',i)}
    g.txt('Landscapes',10,92);g.txt('Fruit',10,185);
  },194);
  sheet(59,'Public post','Contact my classmate~Phone number: 09** *** ****|Classmate~I did not agree to have my number posted.');
  call(60,'Online consultation','A participant wants to begin recording.');
  diagram(61,'Video editor / system alert','The computer reports overheating after a long editing session.','',g=>{
    g.box(7,8,306,122,white);g.box(14,16,292,29,navy);g.txt('Long editing session',24,36,14,white);
    g.oval(44,77,9,24,null,rust);g.disc(44,99,13,rust);g.box(40,65,8,36,rust);
    g.txt('Temperature warning',79,75,17,rust);g.txt('Computer overheating',79,102,15);
  },138);
  diagram(62,'Desktop / two windows','A spreadsheet is open beside private messages.','Show the spreadsheet during a meeting. Keep messages private.',g=>{
    for(let x of [6,163]){g.box(x,7,150,121,white);g.box(x,7,150,31,navy)}
    g.txt('Spreadsheet',19,28,14,white);g.txt('Messages',176,28,14,white);
    for(let i=0;i<4;i++){g.box(15+i*42,48,1,66,slate);g.box(15,48+i*22,127,1,slate)}
    g.box(176,49,92,26,mint);g.box(195,85,105,27,sky);g.txt('Private',209,104);
  },136);
  diagram(63,'Another store’s page','A bread photograph on a different business page.','Your store wants to reuse this photograph.',g=>{
    photo(g,10,9,300,102,'bread');g.box(10,111,300,35,white);g.txt('From our bakery',24,134);
  },155);
  chart(64,'Public account','Recent activity','Visibility','Posted a photo~Public|Left a comment~Public');
  email(65,'Inbox / attachment','From~Unknown contact|Subject~Class material|File~Notes.zip','The learner suspects the attachment may contain malware.');
  sharing(66,'Project','Instructor','The instructor will leave review comments without changing the project.');
  diagram(67,'Desktop station','A desktop monitor shows a blank field for letters and numbers. The input device is missing.','Enter letters and numbers.',g=>{
    screen(g,45,8,230,115);g.box(131,121,58,10,navy);g.box(100,130,120,7,navy);
    g.txt('Learner code',70,42);g.box(70,52,179,35,sky);g.box(81,58,2,23,ink);
  },148);
  portal(68,'Search result / preview','Scholarship application','Student assistance program','The page resembles a government website.');
  chat(69,'AI report / fact check','Draft~All five centers offer evening classes.|Verified timetable~Three of the five centers offer evening classes.');
  sheet(70,'Cloud file alert','Project.docx~File changed since you last opened it.|Learner’s note~I did not expect this change. I need the earlier copy.');
  call(71,'Group meeting','Strangers keep joining and interrupting the call.',['Host','Unknown guest']);
  chat(72,'Client request','Client~Can you add a popular copyrighted song to our campaign video?');
  sheet(73,'Website and school report','Web article~The garden team planted beans along the school fence.|Report draft~The garden team planted beans along the school fence.');
  blankSite(74,'My portfolio','This portfolio will be shown to potential employers.');
  chat(75,'Class report / online','Member A~We are both working on the report.|Member B~How will we know who changed each section?');
  diagram(76,'Photo preview','Behind the foreground plant, an ID card is visible on the desk.','The original photo shows readable details. This sample masks them.',g=>{
    g.box(8,8,304,156,cream);g.box(8,74,304,90,'#C99868');
    g.box(171,52,125,80,white);g.box(171,52,125,24,navy);g.txt('STUDENT ID',187,69,14,white);
    g.disc(194,94,9,slate);g.oval(194,113,15,9,slate);g.txt('A. ***',218,98,14);g.txt('***-***',218,119,14);
    g.path('91,119 91,33',leaf,5);g.oval(66,52,26,13,teal);g.oval(115,73,26,14,leaf);g.oval(93,32,13,17,leaf);
    g.poly('55,99 128,99 117,151 66,151',rust);
  },172);
  chat(77,'AI assistant','Learner~Summarize this long news article.|Assistant~Here is a short summary of the report. [Draft ready]');
  chart(78,'Account notes','Service','Password','Email~Same simple one|School~Same simple one|Social app~Same simple one','Actual passwords are hidden.');
  email(79,'Sent email','To~Teacher|Subject~Assignment|Attached~Assignment-v1.pdf','The old version was sent. The revision is v2.');
  webSearch(80,'Find official A&E application instructions.');

  chat(81,'Online writing tool','Learner~Draft a cover letter for a store assistant position.|Tool~Dear Hiring Manager, I am writing to apply for ...');
  sheet(82,'Computer virus prevention','Article A~A single protective measure is enough.|Article B~Several protective measures are needed.');
  chat(83,'Community research','Two learners~How could our town reduce traffic without making it harder to get to work?|AI assistant~I can suggest several options.');
  call(85,'ALS online class','Turn off your microphone.',['You','Teacher']);
  sharing(86,'Cloud file','One mentor','Only this mentor should be able to leave comments without editing.');
  chat(87,'Assignment draft','Learner~Prepare a first draft for my assignment.|AI assistant~Draft ready for your review.');
  diagram(88,'Résumé / team request','A résumé includes masked phone and email fields. The team needs its layout only.','The project team needs only the layout.',g=>{
    g.box(23,7,274,153,white);g.box(23,7,274,33,teal);g.txt('Résumé',36,30,17,white);
    g.txt('Phone',37,65);g.txt('09** *** ****',132,65);
    g.txt('Email',37,90);g.txt('a***@example.invalid',132,90,14);
    g.txt('Experience',37,121);g.box(37,133,198,4,slate);g.box(37,145,152,4,slate);
  },168);
  sharing(89,'Cloud folder','Classmate','One classmate must add new documents to this folder.');
  transfer(91,true,'A module PDF moves from the website to the phone.');
  chat(92,'Class instructions','Teacher~Please submit your documents in PDF format.');
  diagram(93,'Learning center','Two powered computers show Wi-Fi unavailable.','The computers turn on but Wi-Fi is unavailable.',g=>{
    for(let x of [9,166]){
      screen(g,x,10,145,106);g.box(x+48,115,49,10,navy);
      g.txt('Wi-Fi',x+53,40);g.txt('Unavailable',x+30,68,15,rust);g.disc(x+124,108,4,gold);
    }
  },136);
  diagram(94,'Tourism video / preview','A scene of hills with the subtitle Welcome to our town and a sound track.','The video is ready for its final review.',g=>{
    photo(g,7,6,306,97);g.box(44,70,232,28,navy);g.txt('Welcome to our town',85,89,15,white);
    g.txt('Audio',13,133);wave(g,128,26,teal);
  },152);
  files(95,'My cloud folder','Class project.pdf','Saved online.');
  diagram(96,'Poster / online photos','Two online photo thumbnails and a draft poster.','The learner plans to use photos found online.',g=>{
    photo(g,10,9,115,65);photo(g,10,82,115,65,'fruit');g.arrow(134,78,174,78);doc(g,183,9,126,138,'Poster draft');
  },156);
  diagram(97,'Interview / audio mix','Music dominates the quieter narration.','The music makes the interview hard to hear.',g=>{
    g.box(5,6,310,59,white);g.box(5,71,310,59,white);
    g.txt('Voice',17,41);wave(g,36,9,teal);g.txt('Music',17,106);wave(g,101,50,blue);
  },137);
  chart(98,'Population / source data','Barangay','Residents','A~1,200|B~1,800','Prepare a chart comparing the two barangays.');
  diagram(99,'Page from search result','Sign in prompt with a blank password field.','The page looks suspicious.',g=>{
    g.box(16,8,288,121,white);g.txt('Sign in',34,34,17);g.txt('Password',34,61,15,stone);
    g.box(34,69,249,37,sky);g.box(46,76,2,23,ink);
  },137);
  email(100,'Class email','To~ALS teacher|Subject~Class poster|Attached~Poster.pdf','The class is about to send the finished poster.');
  sharing(101,'Group document','Teammate','The teammate must revise the document.');
  chat(102,'Design inquiry','Client~Could you give me a price for a poster?|Freelancer~I need a few more details first.');
  chart(103,'Connection panel','Network','Status','Public Wi-Fi~Connected','The learner wants to open an important account.');
  files(104,'Cloud / link request','Research article.pdf','The teacher requests the article through a cloud link.');
  diagram(105,'External display','A laptop and a monitor with an unspecified connection.','Connect the laptop to the external monitor.',g=>{
    screen(g,12,38,117,85);g.poly('12,123 129,123 139,139 2,139',stone);
    screen(g,174,10,141,101);g.box(230,110,30,14,navy);g.box(202,124,86,8,navy);
    g.path('129,84 174,84',slate,3);g.disc(151,84,14,gold);g.txt('?',146,90,18);g.txt('Laptop',42,163);g.txt('Monitor',214,163);
  },174);
  chart(106,'Account activity','Public post','Status','Personal details~Posted|Same post~Deleted','Personal details are hidden in this sample.');
  email(107,'Inbox / training','From~offer91@x.invalid|Subject~Free training|Message~A place is available.','The sender address seems unusual.');
  email(108,'New email','To~Class teacher|_____~Leader 1, Leader 2|Subject~Project update','The teacher asks for both leaders to receive a copy.');
  diagram(109,'Poster / enlarged print','The preview has a smooth sun. The enlarged print shows a stepped edge and lost detail.','The enlarged poster looks blurry.',g=>{
    g.box(11,39,81,75,sea);g.disc(52,75,24,gold);g.arrow(98,78,139,78);
    g.box(147,7,164,141,sea);
    for(let y=0;y<9;y++)for(let x=0;x<9;x++)if((x-4)**2+(y-4)**2<=17)g.box(166+x*14,14+y*14,14,14,gold);
    g.txt('Preview',22,168);g.txt('Large print',186,168);
  },178);
  sheet(110,'Small store / campaign','Audience~Nearby residents|Planning notes~________________________');
  chat(111,'Job application / AI','Learner~Help me draft my application.|Draft~Dear Hiring Manager, I would like to apply for the position ...');
  files(112,'Shared folder','Resume.pdf|Scanned ID.jpg','The folder contains both documents.');
  chat(113,'Message request','Stranger~[Requests personal photos and asks the student to keep it secret.]');
  sheet(114,'Software copy','Paid application~Installation pending|Source~Unauthorized copy');
  blankSite(115,'Community topics','Visitors need to move easily among topics.');
  permissions(116,'Social account sign-in',['Profile details','Contact list','All profile photos','Posts and activity'],'The app requests broad access during sign-in.');
  chat(117,'Incoming message','Unknown sender~Verify your bank password using this link.|Link~[Inactive sample]');
  sharing(118,'Portfolio','Teacher','Allow the teacher to read the portfolio without changing it.');
  call(119,'Video conference','Show your worksheet to the other participants.');
  blankSite(120,'Graphics portfolio','Choose work to demonstrate design skills.');
  // Keep the old stimulus available for saved attempts.
  const previous=figures.get('LS6-JHS-066');
  add(66,206,"An instructor needs to add comments to one project file without changing its contents. The available roles are Viewer, Commenter, Editor and Owner.",g=>{
    const text=(value,x,y,bold=false)=>g.label(value,x,y,14,bold,navy);
    const heading=(g,title)=>{
      g.box(0,0,320,206,'#eef6fb');
      g.box(0,0,320,34,navy);
      g.label(title,12,23,16,true,white);
    };
    heading(g,'Share project file • Sample');
    text('Instructor',14,57);
    g.box(12,68,296,84,'#8298ad');
    g.box(13,69,294,82,white);
    text('Select a role',24,91,true);
    text('Viewer',24,116);text('Commenter',153,116);
    text('Editor',24,140);text('Owner',153,140);
    text('The instructor needs to add comments',12,174);
    text('without changing the file’s contents.',12,194);
  });
  figures.get('LS6-JHS-066').previous={stimulus:"An instructor needs to review comments but should not revise a project.",figure:previous};
  return figures;
})();

// Set D • Original simulated interfaces and records for offline practice.
(function(){
 const ink='#143653',teal='#087263',sky='#eaf4fa',white='#ffffff',mint='#d4f0e6',gold='#ffd36c',rust='#903f28'
 const figures=globalThis.ls6Figures
 function add(n,height,title,paint){
  figures.set('LS6-JHS-'+n,{width:320,height,description:descriptions[n],draw(g){
   const B=(x,y,w,h,c=white)=>g.box(x,y,w,h,c)
   const T=(text,x,y,z=15,b=false,c=ink)=>g.label(text,x,y,z,b,c)
   const F=(points,fill)=>g.path(points,{fill,closed:true})
   B(0,0,320,height,sky);B(0,0,320,34,ink);T(title,12,23,16,true,white)
   paint(B,T,F)
  }})
 }
 const descriptions={
  "121": "Center note — Book swap, Saturday, 9 am, Room 2. AI draft — Join the free book swap on Sunday at 9 am in Room 2. The center requires a one-sentence notice using only facts in its note.",
  "125": "File picker. Map.pdf saved 3:50 pm, Map-final.pdf saved 3:15 pm and Map-copy.pdf saved 4:05 pm. The required map includes a new footbridge.",
  "128": "Sample upload. Required PNG image, limit 2 MB. Selected file Logo.jpg, 640 KB. Status rejected, file format unsupported.",
  "134": "Port labels. Laptop outputs include HDMI, a 3.5 mm headphone jack and a USB-A data port. The projector has HDMI IN, VGA IN and AUDIO IN.",
  "135": "Shared stock sheet. Columns A, B and C contain item, stock and issued. Column D uses =B2-C2 and =B3-C3 for remaining stock. Helpers update columns B and C.",
  "141": "Export preview. Original artwork 2400 by 1600 pixels. Exported image 300 by 200 pixels. The display needs 1200 by 800 pixels.",
  "142": "Two delivery charts. Team A made 48 deliveries and Team B made 52. Both bars have the same drawn height. The first scale ends at 48 and the second at 52.",
  "149": "Sample photo preview. A finished model house is on the left. A slip with a learner’s name and phone number is on the right. The current audience is Public.",
  "157": "Draft phone poster. A large dark heading reads “Bring a friend!” and much smaller pale lettering below reads “Repair workshop, Friday, 2 pm, Hall B”."
}
 add(121,244,'AI writing assistant • Simulation',(B,T)=>{
 B(12,45,296,79,white);T('CENTER NOTE',22,65,13,true,teal)
 T('Book swap',22,88,18,true);T('Saturday   /   9 am   /   Room 2',22,111,15)
 B(12,135,296,74,mint);T('AI DRAFT',22,155,13,true,teal)
 T('Join the free book swap on Sunday',22,178,15);T('at 9 am in Room 2.',22,197,15)
 T('One sentence. Use only the center note.',14,230,14)
 })
 add(125,219,'Choose a file • Maps',(B,T)=>{
 T('File name',18,59,14,true);T('Last saved',205,59,14,true)
 ;[['Map.pdf','3:50 pm'],['Map-final.pdf','3:15 pm'],['Map-copy.pdf','4:05 pm']].forEach(([file,time],i)=>{
 const y=68+i*37;B(10,y,300,35);B(18,y+8,14,18,teal);B(20,y+10,10,14);T(file,44,y+23);T(time,205,y+23)
 })
 T('Required feature: new footbridge',14,201,15,true)
 })
 add(128,194,'Logo upload • Sample portal',(B,T)=>{
 B(10,44,300,51);T('Accepted format',20,65,14);T('PNG',226,65,15,true)
 T('Maximum size',20,86,14);T('2 MB',226,86,15,true)
 B(10,101,300,36);T('Logo.jpg',20,125,16,true);T('640 KB',226,125)
 B(10,143,300,40,'#fff1dc');T('Rejected: unsupported format',19,169,15,true,rust)
 })
 add(134,192,'Connection labels',(B,T,F)=>{
 ;[['Laptop outputs',12],['Projector inputs',166]].forEach(([h,x],i)=>{
 B(x,44,142,136);T(h,x+7,66,15,true)
 ;(i?['HDMI IN','VGA IN','AUDIO IN']:['HDMI','USB-A data','3.5 mm audio']).forEach((s,j)=>{
 const y=78+j*33
 if(!j) F([[x+8,y],[x+32,y],[x+32,y+8],[x+28,y+13],[x+12,y+13],[x+8,y+8]],ink)
 else if(j===1&&i){
 F([[x+6,y-1],[x+34,y-1],[x+31,y+15],[x+9,y+15]],ink)
 for(let r=0;r<3;r++)for(let k=0;k<5;k++)B(x+10+k*4+(r%2),y+2+r*4,2,2)
 }
 else if(j===1){B(x+8,y,24,14,ink);B(x+11,y+3,18,8);B(x+11,y+3,18,3,teal);}
 else {const circ=r=>Array.from({length:20},(_,k)=>[x+20+r*Math.cos(k*Math.PI/10),y+6+r*Math.sin(k*Math.PI/10)]);F(circ(8),ink);F(circ(4),white)}
 T(s,x+39,y+12,14)
 })
 })
 })
 add(135,209,'Shared stock sheet',(B,T)=>{
 const cols=[6,32,100,163,225,314]
 ;[['','A','B','C','D'],['1','Item','Stock','Issued','Left'],['2','Pens','40','12','=B2-C2'],['3','Pads','35','10','=B3-C3']].forEach((row,i)=>{
 const y=43+32*i
 row.forEach((v,j)=>{B(cols[j],y,cols[j+1]-cols[j]-1,31,!i||!j?ink:i===1?mint:white);T(v,cols[j]+6,y+21,14,i<2||!j,!i||!j?white:ink)})
 })
 T('Helpers enter counts in B and C.',12,193)
 })
 add(141,177,'Banner • Image dimensions',(B,T)=>{
 T('File or device',15,58,14,true);T('Pixels',175,58,14,true)
 ;[['Original artwork','2400 x 1600'],['Exported image','300 x 200'],['Display needs','1200 x 800']].forEach(([l,r],i)=>{
 const y=66+35*i;B(10,y,300,33);T(l,16,y+22);T(r,176,y+22,15,true)
 })
 })
 add(142,208,'Deliveries • Two draft charts',(B,T)=>{
 ;[48,52].forEach((max,i)=>{
 const x=9+i*154
 B(x,43,147,154);T('Team '+'AB'[i],x+43,65,15,true)
 B(x+42,79,2,87,ink);B(x+42,165,93,2,ink)
 ;[max,max/2,0].forEach((v,j)=>{T(String(v),x+12,85+43*j,13);B(x+36,79+43*j,8,2,ink)})
 B(x+63,79,52,86,teal);T(String(max),x+78,103,16,true,white);T('Deliveries',x+53,187,14)
 })
 })
 add(149,232,'Photo preview • Sample',(B,T,F)=>{
 B(10,44,300,134,'#f3e5c9')
 B(25,100,115,64,white);F([[15,100],[81,55],[151,100]],rust)
 B(68,119,30,45,teal);B(35,113,21,23,ink);B(110,113,20,23,ink)
 B(160,72,141,84);T('Contact slip',169,93,14,true);T('Name: Learner A',169,117,14);T('Phone: 09xx xxx',169,139,14)
 B(10,186,300,36);T('Audience',19,210,15,true);T('Public',204,210);F([[276,201],[288,201],[282,208]],ink)
 })
 add(157,198,'Draft poster • Phone preview',(B,T)=>{
 B(15,44,290,143,white);B(15,44,290,9,gold)
 T('Bring a friend!',34,96,31,true)
 T('Repair workshop',34,134,14,false,'#687b89')
 T('Friday, 2 pm, Hall B',34,157,14,false,'#687b89')
 })
})();
