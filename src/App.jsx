import { useState } from "react";

const SECTIONS_CONFIG = [
  {
    id: "auderghem", title: "Commune d'Auderghem", emoji: "🏘️",
    color: "#2E7D32", bg: "#E8F5E9",
    sources: ["auderghem.be", "lauderghemois", "nous.auderghem.be", "bx1.be/auderghem", "lavenir.net/auderghem", "dhnet.be/auderghem"]
  },
  {
    id: "region", title: "Région de Bruxelles-Capitale", emoji: "🏛️",
    color: "#1565C0", bg: "#E3F2FD",
    sources: ["parlement.brussels", "pouvoirs-locaux.brussels", "urban.brussels", "environnement.brussels", "perspective.brussels", "mobilite.brussels", "safe.brussels", "beliris.brussels"]
  },
  {
    id: "brulocalis", title: "Brulocalis", emoji: "📋",
    color: "#6A1B9A", bg: "#F3E5F5",
    sources: ["brulocalis.brussels"]
  },
  {
    id: "cocof", title: "COCOF", emoji: "🎓",
    color: "#E65100", bg: "#FFF3E0",
    sources: ["cocof.brussels"]
  },
  {
    id: "fwb", title: "Fédération Wallonie-Bruxelles", emoji: "📚",
    color: "#00695C", bg: "#E0F2F1",
    sources: ["federation-wallonie-bruxelles.be"]
  },
  {
    id: "ieb", title: "Inter-Environnement Bruxelles", emoji: "🌿",
    color: "#558B2F", bg: "#F1F8E9",
    sources: ["ieb.be"]
  },
  {
    id: "police_social", title: "Sécurité, social & services locaux", emoji: "🚔",
    color: "#37474F", bg: "#ECEFF1",
    sources: ["policezone5.be", "cpas-auderghem.be", "stib.be", "bruxelles-proprete.be", "actiris.brussels", "hub.brussels"]
  },
  {
    id: "communes_voisines", title: "Communes voisines", emoji: "🗺️",
    color: "#795548", bg: "#EFEBE9",
    sources: ["woluwe-saint-pierre.be", "watermael-boitsfort.be", "ixelles.be"]
  },
  {
    id: "parti", title: "Ecolo-Groen", emoji: "☘️",
    color: "#4CAF50", bg: "#F9FBE7",
    sources: ["ecolo.be", "groen.be", "ecolobruxelles.be"]
  },
  {
    id: "analyse", title: "Presse hebdo & analyses", emoji: "🔬",
    color: "#4527A0", bg: "#EDE7F6",
    sources: ["levif.be", "medor.coop", "crisp.be", "alter-echos.be", "politique-magazine.be"]
  },
  {
    id: "media", title: "Médias quotidiens", emoji: "📰",
    color: "#263238", bg: "#ECEFF1",
    sources: ["bx1.be", "rtbf.be/bruxelles", "bruzz.be", "lesoir.be", "dhnet.be", "lalibre.be",
              "sudpresse.be", "rtl.be", "bel-rtl.be", "vivacite.be", "lacapitale.be",
              "bruxellesbondyblog.fr", "alterechos.be", "metrotime.be", "7sur7.be", "brusselstimes.com"]
  },
  {
    id: "social_media", title: "Réseaux sociaux (veille partielle)", emoji: "📱",
    color: "#1976D2", bg: "#E3F2FD",
    sources: ["facebook.com (public)", "x.com / twitter", "instagram.com (public)", "linkedin.com (public)"]
  },
  {
    id: "google_alert", title: "Google Alert — Auderghem", emoji: "🔔",
    color: "#DB4437", bg: "#FBE9E7",
    sources: ["google.com/alerts (Auderghem)"]
  },
];

const SOURCE_COLORS = {
  "auderghem.be":"#2E7D32","lauderghemois":"#1B5E20","brulocalis.brussels":"#6A1B9A",
  "cocof.brussels":"#E65100","federation-wallonie-bruxelles.be":"#00695C",
  "parlement.brussels":"#1565C0","pouvoirs-locaux.brussels":"#1976D2",
  "urban.brussels":"#0277BD","environnement.brussels":"#2E7D32","perspective.brussels":"#283593",
  "safe.brussels":"#37474F","beliris.brussels":"#546E7A","mobilite.brussels":"#01579B",
  "ieb.be":"#558B2F","policezone5.be":"#455A64","cpas-auderghem.be":"#5D4037",
  "stib.be":"#004D40","bruxelles-proprete.be":"#1B5E20","actiris.brussels":"#0D47A1",
  "hub.brussels":"#006064","woluwe-saint-pierre.be":"#4E342E","watermael-boitsfort.be":"#3E2723",
  "ixelles.be":"#4A148C","ecolo.be":"#2E7D32","groen.be":"#388E3C","ecolobruxelles.be":"#43A047",
  "levif.be":"#311B92","medor.coop":"#880E4F","crisp.be":"#1A237E","alter-echos.be":"#004D40",
  "politique-magazine.be":"#212121","bx1.be":"#B71C1C","rtbf.be":"#C62828","bruzz.be":"#4A148C",
  "lesoir.be":"#1A237E","dhnet.be":"#880E4F","lalibre.be":"#1565C0","sudpresse.be":"#E53935",
  "rtl.be":"#E65100","bel-rtl.be":"#F57F17","vivacite.be":"#6A1B9A","lacapitale.be":"#AD1457",
  "bruxellesbondyblog.fr":"#00695C","alterechos.be":"#2E7D32","metrotime.be":"#0277BD",
  "7sur7.be":"#C62828","brusselstimes.com":"#004D40",
  "facebook.com (public)":"#1877F2","x.com / twitter":"#000000",
  "instagram.com (public)":"#E1306C","linkedin.com (public)":"#0A66C2",
  "google.com/alerts (Auderghem)":"#DB4437",
};

const SYSTEM_PROMPT = `Tu es un assistant spécialisé pour un conseiller communal Ecolo-Groen d'Auderghem (Bruxelles). Tu génères une newsletter hebdomadaire professionnelle en cherchant les actualités récentes (7 derniers jours). Retourne UNIQUEMENT un objet JSON valide, sans texte ni backticks.

Format JSON :
{
  "date": "...",
  "intro": "courte phrase d'accroche éditoriale",
  "sections": [
    {"id":"auderghem","items":[...]},
    {"id":"region","items":[...]},
    {"id":"brulocalis","items":[...]},
    {"id":"cocof","items":[...]},
    {"id":"fwb","items":[...]},
    {"id":"ieb","items":[...]},
    {"id":"police_social","items":[...]},
    {"id":"communes_voisines","items":[...]},
    {"id":"parti","items":[...]},
    {"id":"analyse","items":[...]},
    {"id":"media","items":[...]},
    {"id":"social_media","items":[...]},
    {"id":"google_alert","items":[...]}
  ]
}

Chaque item : {"title":"...","summary":"2-3 phrases","source":"nom exact du site","url":"url si disponible"}

Sources à interroger :
- auderghem : auderghem.be/news, lauderghemois, bx1.be auderghem, lavenir.net auderghem
- région : parlement.brussels, pouvoirs-locaux.brussels, urban.brussels, environnement.brussels, perspective.brussels, mobilite.brussels, safe.brussels, beliris.brussels
- brulocalis : brulocalis.brussels
- cocof : cocof.brussels
- fwb : federation-wallonie-bruxelles.be
- ieb : ieb.be communiqués et analyses
- police_social : site policezone5 (Uccle/Watermael/Auderghem), cpas auderghem, stib.be actualités, bruxelles-proprete.be, actiris.brussels, hub.brussels
- communes_voisines : woluwe-saint-pierre.be, watermael-boitsfort.be, ixelles.be — projets et décisions récentes pertinentes
- parti : ecolo.be, groen.be, ecolo bruxelles — communiqués et positions récentes
- analyse : levif.be bruxelles, medor.coop, crisp.be, alter-echos.be
- media : bx1.be, rtbf.be/bruxelles, bruzz.be, lesoir.be, dhnet.be, lalibre.be, sudpresse bruxelles, rtl.be, bel-rtl, vivacite, lacapitale, bruxellesbondyblog, metrotime, 7sur7, brusselstimes
- social_media : recherche web "Auderghem" site:facebook.com posts publics récents + "Auderghem" site:x.com + "Auderghem" site:linkedin.com — ne retourner que des résultats réels et indexés
- google_alert : recherche web "Auderghem" toutes sources confondues, derniers résultats non couverts ailleurs

Priorité : urbanisme, mobilité, environnement, logement, enseignement, social, sécurité, politique communale. Vise 3-4 items/section. Sections social_media et google_alert : 2-5 items si trouvés, sinon items:[] . UNIQUEMENT le JSON.`;

function Spinner() {
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:16,padding:"60px 0"}}>
      <div style={{
        width:48,height:48,border:"4px solid #e0e0e0",
        borderTop:"4px solid #2E7D32",borderRadius:"50%",
        animation:"spin 1s linear infinite"
      }}/>
      <p style={{color:"#666",fontSize:14,textAlign:"center"}}>
        Interrogation de toutes les sources…<br/>
        <span style={{fontSize:12,color:"#999"}}>Merci de patienter ~60 secondes</span>
      </p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

function ArticleCard({ item, color }) {
  const tagColor = SOURCE_COLORS[item.source] || color;
  return (
    <div style={{
      background:"#fff",border:`1px solid ${color}22`,
      borderLeft:`4px solid ${color}`,borderRadius:8,
      padding:"11px 13px",marginBottom:9
    }}>
      <div style={{fontWeight:600,fontSize:13.5,color:"#1a1a1a",marginBottom:5,lineHeight:1.4}}>
        {item.url
          ? <a href={item.url} target="_blank" rel="noreferrer"
              style={{color:"#1a1a1a",textDecoration:"none"}}
              onMouseOver={e=>e.target.style.color=color}
              onMouseOut={e=>e.target.style.color="#1a1a1a"}>{item.title}</a>
          : item.title}
      </div>
      <p style={{margin:0,fontSize:12.5,color:"#555",lineHeight:1.6}}>{item.summary}</p>
      <div style={{marginTop:7,display:"flex",alignItems:"center",gap:7,flexWrap:"wrap"}}>
        <span style={{
          fontSize:10.5,fontWeight:700,color:"#fff",
          background:tagColor,padding:"2px 8px",borderRadius:12
        }}>{item.source}</span>
        {item.url && <a href={item.url} target="_blank" rel="noreferrer"
          style={{fontSize:11,color:"#aaa",textDecoration:"none"}}>Lire →</a>}
      </div>
    </div>
  );
}

function Section({ section, config }) {
  const [open, setOpen] = useState(true);
  if (!section) return null;
  const items = section.items || [];
  return (
    <div style={{marginBottom:16}}>
      <div onClick={()=>setOpen(o=>!o)} style={{
        display:"flex",alignItems:"center",justifyContent:"space-between",
        background:config.bg,border:`1px solid ${config.color}33`,
        borderRadius:open?"10px 10px 0 0":10,
        padding:"10px 14px",cursor:"pointer",userSelect:"none"
      }}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:17}}>{config.emoji}</span>
          <span style={{fontWeight:700,fontSize:13.5,color:config.color}}>{config.title}</span>
          <span style={{
            background:items.length?config.color:"#ccc",color:"#fff",
            borderRadius:12,fontSize:11,fontWeight:700,padding:"2px 7px"
          }}>{items.length}</span>
        </div>
        <span style={{color:config.color,fontSize:15}}>{open?"▾":"▸"}</span>
      </div>
      {open && (
        <div style={{
          border:`1px solid ${config.color}22`,borderTop:"none",
          borderRadius:"0 0 10px 10px",padding:items.length?"9px 9px 1px":"10px 14px"
        }}>
          {items.length
            ? items.map((item,i)=><ArticleCard key={i} item={item} color={config.color}/>)
            : <p style={{margin:0,fontSize:12,color:"#aaa",fontStyle:"italic"}}>Aucune actualité récente trouvée pour cette section.</p>
          }
        </div>
      )}
    </div>
  );
}

function SourceBadge({ src }) {
  const color = SOURCE_COLORS[src] || "#666";
  return (
    <span style={{
      fontSize:10,background:color+"18",color:color,border:`1px solid ${color}33`,
      padding:"2px 7px",borderRadius:10,fontFamily:"monospace",whiteSpace:"nowrap"
    }}>{src}</span>
  );
}

const totalSources = SECTIONS_CONFIG.flatMap(s=>s.sources).length;

function ApiKeyInput({ apiKey, onChange }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{background:"#fff",borderRadius:10,padding:"11px 14px",marginBottom:14,border:"1px solid #e0e0e0",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
      <span style={{fontSize:12,fontWeight:700,color:"#555",whiteSpace:"nowrap"}}>🔑 Clé API Anthropic</span>
      <div style={{flex:1,minWidth:220,display:"flex",gap:6,alignItems:"center"}}>
        <input
          type={show?"text":"password"}
          value={apiKey}
          onChange={e=>onChange(e.target.value)}
          placeholder="sk-ant-api03-…"
          style={{flex:1,border:"1px solid #ddd",borderRadius:6,padding:"5px 9px",fontSize:12,fontFamily:"monospace",outline:"none"}}
        />
        <button onClick={()=>setShow(s=>!s)} style={{background:"none",border:"1px solid #ddd",borderRadius:6,padding:"5px 8px",fontSize:11,cursor:"pointer",color:"#888"}}>
          {show?"Masquer":"Voir"}
        </button>
      </div>
      {apiKey
        ? <span style={{fontSize:11,color:"#2E7D32",fontWeight:600}}>✓ Clé enregistrée</span>
        : <span style={{fontSize:11,color:"#E65100"}}>Requise pour générer</span>
      }
    </div>
  );
}

export default function App() {
  const [newsletter, setNewsletter] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSources, setShowSources] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("anthropic_api_key") || "");

  const handleApiKey = (val) => {
    setApiKey(val);
    if (val) localStorage.setItem("anthropic_api_key", val);
    else localStorage.removeItem("anthropic_api_key");
  };

  const generate = async () => {
    if (!apiKey) { setError("Veuillez saisir votre clé API Anthropic."); return; }
    setLoading(true); setError(null); setNewsletter(null);
    const today = new Date().toLocaleDateString("fr-BE",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",max_tokens:8000,
          tools:[{type:"web_search_20250305",name:"web_search"}],
          system:SYSTEM_PROMPT,
          messages:[{role:"user",content:`Génère la newsletter hebdomadaire du ${today}. Recherche les actualités récentes de cette semaine pour chaque section.`}]
        })
      });
      const data = await res.json();
      if(data.error) throw new Error(data.error.message);
      const txt = data.content.filter(b=>b.type==="text").map(b=>b.text).join("");
      const clean = txt.replace(/```json|```/g,"").trim();
      const s=clean.indexOf("{"),e=clean.lastIndexOf("}");
      if(s===-1||e===-1) throw new Error("Réponse invalide du modèle (JSON introuvable).");
      setNewsletter(JSON.parse(clean.slice(s,e+1)));
    } catch(err) { setError("Erreur : "+err.message); }
    finally { setLoading(false); }
  };

  const copyText = () => {
    if(!newsletter) return;
    const out = newsletter.sections?.map(sec=>{
      const cfg = SECTIONS_CONFIG.find(c=>c.id===sec.id);
      const items = (sec.items||[]).map(i=>`• ${i.title}\n  ${i.summary}\n  [${i.source}]${i.url?" — "+i.url:""}`).join("\n\n");
      return `## ${cfg?.emoji||""} ${cfg?.title||sec.id}\n\n${items||"(aucune actualité)"}`;
    }).join("\n\n---\n\n");
    navigator.clipboard.writeText(`NEWSLETTER AUDERGHEM & BRUXELLES\n${newsletter.date}\n\n${newsletter.intro||""}\n\n${out}`);
  };

  const totalItems = newsletter?.sections?.reduce((acc,s)=>acc+(s.items?.length||0),0)||0;

  return (
    <div style={{fontFamily:"'Segoe UI',system-ui,sans-serif",maxWidth:820,margin:"0 auto",padding:"18px 13px",background:"#f7f8fa",minHeight:"100vh"}}>

      <ApiKeyInput apiKey={apiKey} onChange={handleApiKey}/>

      {/* Header */}
      <div style={{
        background:"linear-gradient(135deg,#1B5E20 0%,#2E7D32 55%,#388E3C 100%)",
        borderRadius:14,padding:"22px 26px",marginBottom:16,color:"#fff",
        boxShadow:"0 4px 20px rgba(46,125,50,0.3)"
      }}>
        <div style={{display:"flex",alignItems:"flex-start",gap:11,marginBottom:12}}>
          <span style={{fontSize:28}}>🌿</span>
          <div>
            <h1 style={{margin:0,fontSize:19,fontWeight:800}}>Newsletter Auderghem &amp; Bruxelles</h1>
            <p style={{margin:"3px 0 0",fontSize:11.5,opacity:.85}}>
              {SECTIONS_CONFIG.length} sections · ~{totalSources} sources · veille hebdomadaire
            </p>
          </div>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <button onClick={generate} disabled={loading||!apiKey} style={{
            background:(loading||!apiKey)?"rgba(255,255,255,0.2)":"#fff",
            color:(loading||!apiKey)?"rgba(255,255,255,0.7)":"#2E7D32",
            border:"none",borderRadius:8,padding:"8px 18px",
            fontWeight:700,fontSize:13,cursor:(loading||!apiKey)?"not-allowed":"pointer",
            boxShadow:"0 2px 8px rgba(0,0,0,0.15)"
          }}>{loading?"⏳ Génération en cours…":"⚡ Générer la newsletter"}</button>
          {newsletter && <>
            <button onClick={copyText} style={{
              background:"rgba(255,255,255,0.15)",color:"#fff",
              border:"1px solid rgba(255,255,255,0.35)",borderRadius:8,
              padding:"8px 14px",fontWeight:600,fontSize:12,cursor:"pointer"
            }}>📋 Copier en texte</button>
            <span style={{
              background:"rgba(255,255,255,0.2)",color:"#fff",
              borderRadius:8,padding:"8px 12px",fontSize:12,fontWeight:600
            }}>✅ {totalItems} articles</span>
          </>}
          <button onClick={()=>setShowSources(s=>!s)} style={{
            background:"rgba(255,255,255,0.1)",color:"#fff",
            border:"1px solid rgba(255,255,255,0.25)",borderRadius:8,
            padding:"8px 12px",fontWeight:600,fontSize:11.5,cursor:"pointer"
          }}>{showSources?"▴ Masquer sources":"▾ Voir sources"}</button>
        </div>
      </div>

      {/* Sources */}
      {showSources && (
        <div style={{background:"#fff",borderRadius:10,padding:"14px 15px",marginBottom:14,border:"1px solid #e0e0e0"}}>
          <div style={{fontWeight:700,fontSize:13,marginBottom:12,color:"#333"}}>
            🗂️ Sources configurées (~{totalSources})
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:12}}>
            {SECTIONS_CONFIG.map(cfg=>(
              <div key={cfg.id} style={{padding:"8px 10px",background:cfg.bg,borderRadius:8,border:`1px solid ${cfg.color}22`}}>
                <div style={{fontSize:12,fontWeight:700,color:cfg.color,marginBottom:6}}>
                  {cfg.emoji} {cfg.title}
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                  {cfg.sources.map(s=><SourceBadge key={s} src={s}/>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {loading && <Spinner/>}
      {error && <div style={{background:"#FFEBEE",border:"1px solid #EF9A9A",borderRadius:10,padding:14,color:"#C62828",fontSize:13}}>⚠️ {error}</div>}

      {newsletter && (
        <div>
          <div style={{
            background:"#fff",borderRadius:10,padding:"13px 17px",marginBottom:14,
            border:"1px solid #e8e8e8",display:"flex",justifyContent:"space-between",
            alignItems:"center",flexWrap:"wrap",gap:8
          }}>
            <div>
              <div style={{fontSize:11,color:"#999",fontWeight:600,textTransform:"uppercase",letterSpacing:.5}}>Édition du</div>
              <div style={{fontSize:16,fontWeight:800,color:"#1a1a1a",textTransform:"capitalize"}}>{newsletter.date}</div>
            </div>
            {newsletter.intro&&<p style={{margin:0,fontSize:13,color:"#555",fontStyle:"italic",maxWidth:430}}>{newsletter.intro}</p>}
          </div>
          {SECTIONS_CONFIG.map(cfg=>{
            const sec = newsletter.sections?.find(s=>s.id===cfg.id);
            return <Section key={cfg.id} section={sec||{id:cfg.id,items:[]}} config={cfg}/>;
          })}
          <div style={{textAlign:"center",padding:"16px 0 6px",color:"#ccc",fontSize:11}}>
            Généré automatiquement · Newsletter Auderghem &amp; Bruxelles · Ecolo-Groen
          </div>
        </div>
      )}

      {!loading&&!newsletter&&!error&&(
        <div style={{textAlign:"center",padding:"45px 20px"}}>
          <div style={{fontSize:42,marginBottom:12}}>📬</div>
          <p style={{fontSize:15,margin:0,color:"#555",fontWeight:600}}>Prêt à générer ta newsletter</p>
          <p style={{fontSize:13,marginTop:6,color:"#999"}}>{SECTIONS_CONFIG.length} sections · ~{totalSources} sources · veille en temps réel</p>
          <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:6,marginTop:14,maxWidth:600,margin:"14px auto 0"}}>
            {SECTIONS_CONFIG.map(cfg=>(
              <span key={cfg.id} style={{
                fontSize:11.5,background:cfg.bg,color:cfg.color,
                border:`1px solid ${cfg.color}33`,borderRadius:20,
                padding:"4px 11px",fontWeight:600
              }}>{cfg.emoji} {cfg.title}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
