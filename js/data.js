/* ===== EDIT ME: all business content lives here ===== */
window.SITE={
  brand:"Ejaz Clothing",
  description:"Bespoke three-piece suits, formalwear and wedding attire, crafted around the individual.",
  phone:"+92 300 000 0000", whatsapp:"923000000000", email:"info@ejazclothing.com",
  address:"Shop 4, Ghousia Plaza, G6, Block C G 6/2 Blue Area, Islamabad, Pakistan", mapQuery:"Shop 4, Ghousia Plaza, G6, Block C G 6/2 Blue Area, Islamabad, Pakistan",
  hours:"Tue – Sun, 11:00 AM – 8:00 PM",
  social:{Instagram:"#",Facebook:"#",Pinterest:"#"},
  formEndpoint:""                     // optional: Formspree/Netlify/Supabase URL to POST enquiries to
};
/* Collections (portfolio categories). Drop cover photos in assets/images/ */
window.COLLECTIONS=[
 {id:"three-piece",title:"Three-Piece Suits",img:"assets/images/col-three-piece.jpg",text:"Jacket, waistcoat and trousers cut as one composition."},
 {id:"two-piece",title:"Two-Piece Suits",img:"assets/images/col-two-piece.jpg",text:"Clean, considered tailoring for every day."},
 {id:"wedding",title:"Wedding Collection",img:"assets/images/col-wedding.jpg",text:"Dressed for the day you will be photographed for decades."},
 {id:"executive",title:"Business & Executive",img:"assets/images/col-executive.jpg",text:"Quiet authority for the boardroom."},
 {id:"traditional",title:"Traditional Formalwear",img:"assets/images/col-traditional.jpg",text:"Heritage silhouettes, finished by hand."},
 {id:"contemporary",title:"Contemporary Menswear",img:"assets/images/col-contemporary.jpg",text:"Modern proportions, restrained detail."}
];
/* Home page cards (names from the brief) mapped to a collection */
window.HOME_COLLECTIONS=[
 {title:"The Classic Collection",cat:"three-piece",text:"Timeless three-piece tailoring in the British and Italian traditions.",img:"assets/images/home-classic.jpg"},
 {title:"The Wedding Collection",cat:"wedding",text:"Considered formalwear for grooms and their closest company.",img:"assets/images/home-wedding.jpg"},
 {title:"The Executive Collection",cat:"executive",text:"Sharp, composed suits made for long days and important rooms.",img:"assets/images/home-executive.jpg"},
 {title:"The Contemporary Collection",cat:"contemporary",text:"Modern cuts that keep the discipline of classic construction.",img:"assets/images/home-contemporary.jpg"}
];
/* Portfolio model: title, slug, category, image, images, description, fabric, color, type, featured, published.
   DEMO ENTRIES: replace with genuine completed work. Missing image files show a neutral placeholder. */
window.PROJECTS=[
 {title:"Charcoal Three-Piece",slug:"charcoal-three-piece",category:"three-piece",image:"assets/images/p1.jpg",images:["assets/images/p1-2.jpg","assets/images/p1-3.jpg","assets/images/p1-4.jpg"],description:"[Describe this commission: the client's brief, the occasion and the finished look.]",fabric:"[Fabric name / mill / weight]",color:"Charcoal",type:"Three-piece",details:"[Special tailoring: lapel width, buttons, lining, waistcoat details]",featured:true,published:true},
 {title:"Midnight Double-Breasted",slug:"midnight-double-breasted",category:"executive",image:"assets/images/p2.jpg",images:["assets/images/p2-2.jpg","assets/images/p2-3.jpg"],description:"[Describe this commission.]",fabric:"[Fabric details]",color:"Midnight navy",type:"Double-breasted",details:"[Tailoring details]",featured:true,published:true},
 {title:"Ivory Wedding Suit",slug:"ivory-wedding-suit",category:"wedding",image:"assets/images/p3.jpg",images:["assets/images/p3-2.jpg","assets/images/p3-3.jpg"],description:"[Describe this commission.]",fabric:"[Fabric details]",color:"Ivory",type:"Wedding suit",details:"[Tailoring details]",featured:true,published:true},
 {title:"Herringbone Classic",slug:"herringbone-classic",category:"traditional",image:"assets/images/p4.jpg",images:["assets/images/p4-2.jpg"],description:"[Describe this commission.]",fabric:"[Fabric details]",color:"Brown herringbone",type:"Two-piece",details:"[Tailoring details]",featured:true,published:true},
 {title:"Waistcoat in Contrast",slug:"waistcoat-in-contrast",category:"contemporary",image:"assets/images/p5.jpg",images:["assets/images/p5-2.jpg"],description:"[Describe this commission.]",fabric:"[Fabric details]",color:"Slate with taupe waistcoat",type:"Waistcoat combination",details:"[Tailoring details]",featured:true,published:true},
 {title:"Black-Tie Evening",slug:"black-tie-evening",category:"wedding",image:"assets/images/p6.jpg",images:["assets/images/p6-2.jpg"],description:"[Describe this commission.]",fabric:"[Fabric details]",color:"Black",type:"Formal evening suit",details:"[Tailoring details]",featured:false,published:true},
 {title:"Pinstripe Executive",slug:"pinstripe-executive",category:"executive",image:"assets/images/p7.jpg",images:["assets/images/p7-2.jpg"],description:"[Describe this commission.]",fabric:"[Fabric details]",color:"Grey pinstripe",type:"Two-piece",details:"[Tailoring details]",featured:false,published:true},
 {title:"Linen Summer Three-Piece",slug:"linen-summer-three-piece",category:"three-piece",image:"assets/images/p8.jpg",images:["assets/images/p8-2.jpg"],description:"[Describe this commission.]",fabric:"[Fabric details]",color:"Sand",type:"Three-piece",details:"[Tailoring details]",featured:false,published:true}
];
window.TESTIMONIALS=[
 {quote:"The fit of my three-piece wedding suit was effortless from the first fitting. Every detail felt intentional.",name:"Tariq Mahmood"},
 {quote:"Ejaz Clothing delivered a charcoal worsted suit that holds its line through twelve-hour boardroom days.",name:"Kamran Siddiqui"},
 {quote:"Unmatched attention to shoulder balance and fabric drape. Truly bespoke craftsmanship.",name:"Bilal Qureshi"}
];
