export default function Home() {
  return (
    <div style={{padding:'20px',maxWidth:'900px',margin:'0 auto'}}>
      <div style={{background:'white',padding:'25px',borderRadius:'20px',marginBottom:'20px'}}>
        <h1 style={{fontSize:'40px',marginBottom:'10px'}}>CalorieTracker</h1>
        <p style={{color:'#666'}}>Hou dagelijks je calorieën en gewicht bij.</p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'20px'}}>
        <div style={{background:'white',padding:'20px',borderRadius:'20px'}}>
          <h2>Dagdoel</h2>
          <h1>1700 kcal</h1>
        </div>

        <div style={{background:'white',padding:'20px',borderRadius:'20px'}}>
          <h2>Gegeten</h2>
          <h1>920 kcal</h1>
        </div>

        <div style={{background:'white',padding:'20px',borderRadius:'20px'}}>
          <h2>Over</h2>
          <h1 style={{color:'green'}}>780 kcal</h1>
        </div>
      </div>

      <div style={{background:'white',padding:'25px',borderRadius:'20px',marginTop:'20px'}}>
        <h2>Vandaag gegeten</h2>

        <div style={{marginTop:'15px'}}>
          <p><strong>Kipfilet</strong> - 320 kcal</p>
          <p><strong>Garnalen</strong> - 380 kcal</p>
          <p><strong>Eiwitshake</strong> - 220 kcal</p>
        </div>
      </div>

      <div style={{background:'white',padding:'25px',borderRadius:'20px',marginTop:'20px'}}>
        <h2>Gewicht</h2>
        <p>Startgewicht: 123 kg</p>
        <p>Huidig gewicht: 121.8 kg</p>
        <p>Doelgewicht: 95 kg</p>
      </div>
    </div>
  )
}
