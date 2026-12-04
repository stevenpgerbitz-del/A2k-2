const venues=[{name:'The Velvet Room',city:'Des Moines, IA',day:'Friday',time:'8 PM – midnight',img:'venue1.jpg',desc:'A cozy stage, velvet booths, and a welcoming crowd.'},{name:'The Brass Mic',city:'Des Moines, IA',day:'Saturday',time:'9 PM – 1 AM',img:'venue2.jpg',desc:'A warm neighborhood bar with a love of big singalongs.'},{name:'The Walnut Lounge',city:'Des Moines, IA',day:'Thursday',time:'8 PM – midnight',img:'venue3.jpg',desc:'An intimate old-school lounge with plenty of heart.'}];const hosts=[{name:'Jamie Rivers',city:'Central Iowa',day:'Friday',time:'The Velvet Room · 8 PM',img:'venue1.jpg',desc:'Friendly karaoke nights and a fair rotation for everyone.'},{name:'Alex Morgan',city:'Des Moines, IA',day:'Thursday',time:'The Walnut Lounge · 8 PM',img:'venue3.jpg',desc:'Classic songs and a welcoming atmosphere.'}];const dlg=document.querySelector('#dialog'),db=document.querySelector('#dialogBody');function show(html){db.innerHTML=html;dlg.showModal()}function card(x,i,type){return `<article class="card"><div class="photo" style="background-image:url('assets/${x.img}')" aria-hidden="true"></div><div class="card-body"><h3>${x.name}</h3><div class="city">${x.city}</div><div class="time">${x.day} · ${x.time}</div><div class="actions"><button data-detail="${type}:${i}">Details</button><button data-next="${type}:${i}">${type==='venue'?'Directions':'View KJ'}</button></div></div></article>`}function invitationCard(kind) {
  const invitations = {
    join: {
      kicker: 'THE STAGE IS YOURS',
      title: 'Are you a KJ?',
      description: 'Join the lounge and let singers discover your next karaoke night.',
      button: 'Join the Community',
      action: 'signin'
    },
    submit: {
      kicker: 'KNOW A GREAT HOST?',
      title: 'Help us find KJs',
      description: 'Know someone who brings the room to life? Suggest a KJ for our team to verify.',
      button: 'Suggest a KJ',
      action: 'report'
    },
    discover: {
      kicker: 'BUILT FOR SINGERS',
      title: 'Find your next night',
      description: 'Discover welcoming karaoke stages and the people behind the microphone.',
      button: 'Find Karaoke',
      action: 'venues'
    }
  };
  const item = invitations[kind];
  return `
    <article class="card kj-invite kj-invite-${kind}">
      <div class="kj-invite-inner">
        <div class="kj-invite-kicker">${item.kicker}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="kj-invite-actions">
          <button class="kj-invite-button" data-invite="${item.action}">${item.button}</button>
        </div>
      </div>
    </article>
  `;
}

function render() {
  const q = document.querySelector('#filter').value.toLowerCase();
  const day = document.querySelector('#day').value;
  const matchingVenues = venues
    .map((v, i) => ({ v, i }))
    .filter(({ v }) =>
      (v.name + ' ' + v.city).toLowerCase().includes(q) && (!day || v.day === day)
    );

  document.querySelector('#venueCards').innerHTML = matchingVenues
    .map(({ v, i }) => card(v, i, 'venue'))
    .join('') || '<p>No sample venues match.</p>';

  const featuredHosts = hosts.slice(0, 3);
  const cards = featuredHosts.map((h, i) => card(h, i, 'host'));
  const invitations = ['join', 'submit', 'discover'];
  const missing = 3 - featuredHosts.length;
  for (let i = 0; i < missing; i++) {
    cards.push(invitationCard(invitations[i]));
  }
  document.querySelector('#hostCards').innerHTML = cards.join('');
}

function detail(type,i){const x=(type==='venue'?venues:hosts)[i];show(`<h2>${x.name}</h2><p>${x.city}</p><p>${x.desc}</p><h3>${type==='venue'?'Karaoke night':'Next appearance'}</h3><p>${x.day} · ${x.time}</p><h3>What the crowd is saying</h3><p>Reviews will appear when the real database is connected.</p><button class="primary" data-review="${type}:${i}">Leave a review</button> <button class="outline" data-modal="report">Report an issue</button><p><small>Fictional sample information for visual review only.</small></p>`)}function report(){show(`<h2>Report an issue</h2><p>In the finished site, reports go to administrators for verification.</p><form class="demo"><label>Type<select><option>Venue</option><option>KJ</option><option>Review</option></select></label><label>Reason<select><option>Incorrect schedule</option><option>No longer has karaoke</option><option>Incorrect information</option><option>Spam or profanity</option><option>Other</option></select></label><label>Details<textarea required></textarea></label><button class="primary">Preview report</button></form><p>No information is sent from this prototype.</p>`)}function review(type,i){const x=(type==='venue'?venues:hosts)[i];show(`<h2>Review ${x.name}</h2><p>Members will sign in to submit reviews in the live site.</p><form class="demo"><label>Rating<select><option>5 stars</option><option>4 stars</option><option>3 stars</option><option>2 stars</option><option>1 star</option></select></label><label>Review<textarea required></textarea></label><button class="primary">Preview review</button></form>`)}document.addEventListener('click',e=>{const b=e.target.closest('[data-detail],[data-next],[data-modal],[data-review],[data-chip]');if(!b)return;if(b.dataset.detail){let[t,i]=b.dataset.detail.split(':');detail(t,+i)}else if(b.dataset.review){let[t,i]=b.dataset.review.split(':');review(t,+i)}else if(b.dataset.next){let[t,i]=b.dataset.next.split(':');if(t==='host')detail(t,+i);else show('<h2>Directions</h2><p>Verified addresses and directions will be connected later. Sample listings do not link to real locations.</p>')}else if(b.dataset.modal){b.dataset.modal==='report'?report():show('<h2>Join the lounge</h2><p>Browse without an account. Registration will be available for reviews, venue submissions, and KJ profiles.</p><p>This is a design-only preview.</p>')}else if(b.dataset.chip){document.querySelectorAll('[data-chip]').forEach(x=>x.classList.toggle('selected',x===b));if(b.dataset.chip!=='Within 25 miles')document.querySelector('#when').value=b.dataset.chip;document.querySelector('#filters').classList.add('visible');document.querySelector('#venues').scrollIntoView({behavior:'smooth'})}});document.querySelector('#close').onclick=()=>dlg.close();document.querySelector('#filter').addEventListener('input',render);document.querySelector('#day').addEventListener('change',render);document.querySelector('#showFilters').onclick=()=>{document.querySelector('#filters').classList.toggle('visible');document.querySelector('#filter').focus()};document.querySelector('#search').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#filters').classList.add('visible');document.querySelector('#venues').scrollIntoView({behavior:'smooth'})});document.addEventListener('submit',e=>{if(e.target.classList.contains('demo')){e.preventDefault();show('<h2>Preview complete</h2><p>Nothing was submitted. This is a design-only prototype.</p>')}});document.querySelector('#buildInfo').addEventListener('click',()=>show(`<h2>Build & Display Info</h2><p><strong>Build:</strong> 2026.12.04-035</p><p><strong>Viewport:</strong> ${innerWidth} × ${innerHeight}</p><p><strong>Screen:</strong> ${screen.width} × ${screen.height}</p><p><strong>Pixel ratio:</strong> ${devicePixelRatio}</p>`));render();

// Invitation actions use existing prototype flows; no live submissions.
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-invite]');
  if (!button) return;
  if (button.dataset.invite === 'venues') {
    document.querySelector('#venues').scrollIntoView({ behavior: 'smooth' });
  } else if (button.dataset.invite === 'report') {
    report();
  } else {
    show('<h2>Join the lounge</h2><p>KJs will be able to register and manage their profiles when authentication is connected.</p><p>This is a design-only preview.</p>');
  }
});
