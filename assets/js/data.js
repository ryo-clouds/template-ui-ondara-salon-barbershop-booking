
/* Ondara sample data — fictional salon. Edit this one file to rebrand:
   hours, services, stylists, deposit policy. The slot engine reads it all. */
window.ONDARA = {
  salon: { name: "Ondara", sample: true },
  /* day: 0=Sunday … 6=Saturday. null = closed. Times are 24h "HH:MM". */
  hours: {0:["10:00","18:00"],1:["09:00","20:00"],2:["09:00","20:00"],3:["09:00","20:00"],4:["09:00","20:00"],5:["09:00","20:00"],6:["09:00","20:00"]},
  slotStepMin: 30,
  deposit: { minMinutes: 90, minPrice: 80, percent: 30, freeCancelHours: 4 },
  services: [
    {id:"skin-fade",name:"Skin fade",cat:"cuts",dur:45,price:38,popular:true,desc:"Consult, fade, razor finish and styling."},
    {id:"cut-finish",name:"Cut & finish",cat:"cuts",dur:60,price:54,popular:true,desc:"Wash, precision cut and blow-finish."},
    {id:"fade-beard",name:"Fade + beard sculpt",cat:"cuts",dur:75,price:58,popular:true,desc:"The full reset: fade, beard shape, hot towel."},
    {id:"beard",name:"Beard sculpt",cat:"cuts",dur:30,price:24,desc:"Shape, line-up and conditioning oils."},
    {id:"kids",name:"Kids' cut (under 12)",cat:"cuts",dur:30,price:28,desc:"Patient, unhurried, parent welcome."},
    {id:"balayage",name:"Balayage",cat:"colour",dur:150,price:145,popular:true,desc:"Hand-painted lightening, toner and finish. Patch test required."},
    {id:"full-colour",name:"Full colour",cat:"colour",dur:120,price:110,desc:"Root-to-tip colour with gloss finish."},
    {id:"root-touch",name:"Root touch-up",cat:"colour",dur:90,price:78,desc:"Regrowth colour matched to your existing shade."},
    {id:"gloss",name:"Gloss & tone",cat:"colour",dur:45,price:52,desc:"Shine treatment and tone refresh between colours."},
    {id:"keratin",name:"Keratin smoothing",cat:"treat",dur:150,price:165,desc:"Frizz control that lasts 8–12 weeks (sample claim — edit)."},
    {id:"scalp",name:"Scalp treatment",cat:"treat",dur:45,price:46,desc:"Exfoliation, massage and targeted treatment."},
    {id:"blowout",name:"Blowout & style",cat:"treat",dur:45,price:42,desc:"Wash, volume blowout and finishing style."},
    {id:"bridal",name:"Occasion styling",cat:"treat",dur:90,price:95,desc:"Updos and occasion hair; trial recommended."}
  ],
  stylists: [
    {id:"mara",name:"Mara Voss",role:"Master barber",level:1.45,rating:4.9,reviews:212,img:"assets/img/barber-working.jpg",services:["skin-fade","fade-beard","beard","cut-finish","kids"],bio:"Fifteen sample years behind the chair; fades and beard architecture."},
    {id:"jonas",name:"Jonas Lind",role:"Senior stylist",level:1.2,rating:4.8,reviews:164,img:"assets/img/barber-client.jpg",services:["cut-finish","skin-fade","kids","blowout","scalp"],bio:"Precision cuts and calm consultations (sample bio)."},
    {id:"priya",name:"Priya Nair",role:"Colour specialist",level:1.2,rating:5.0,reviews:198,img:"assets/img/woman-haircut.jpg",services:["balayage","full-colour","root-touch","gloss","keratin","cut-finish"],bio:"Balayage and lived-in colour, patch-test first (sample bio)."},
    {id:"tomas",name:"Tomás Reyes",role:"Stylist",level:1,rating:4.7,reviews:96,img:"assets/img/masters-customers.jpg",services:["cut-finish","blowout","bridal","scalp","gloss"],bio:"Occasion styling and blowouts that survive the dance floor (sample)."},
    {id:"aiko",name:"Aiko Sato",role:"Senior colourist",level:1.2,rating:4.9,reviews:141,img:"assets/img/salon-interior.jpg",services:["full-colour","root-touch","gloss","keratin","balayage"],bio:"Gloss, tone and keratin smoothing (sample bio)."},
    {id:"sam",name:"Sam Okafor",role:"Barber",level:1,rating:4.8,reviews:88,img:"assets/img/razor-detail.jpg",services:["skin-fade","beard","fade-beard","kids"],bio:"Razor finishes and first-haircut patience (sample bio)."}
  ]
};
