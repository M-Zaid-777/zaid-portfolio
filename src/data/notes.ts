export const notes = [
  {
    slug: "barcode-traceability",
    title: "Following a product from receipt to delivery",
    project: "Fresh Meat",
    projectHref: "/work/1-fresh-meat/",
    text: "For Fresh Meat, the barcode had to connect more than a stock item. The workflow followed lots through receiving, production, cartons, pallets and delivery in Odoo 19 Enterprise.",
    sections: [
      { heading: "At the receiving dock", body: "Supplier and GS1 barcodes helped connect incoming goods to the right records. Secondary units of measure also had to carry through bills of materials and manufacturing orders, so the production team could work with the quantities they actually use." },
      { heading: "Through production and dispatch", body: "I worked on mobile barcode palletizing and lot traceability across the chain. Carton, pallet and traceability PDFs made those records useful beyond the Odoo screen, including when goods were prepared for delivery." },
    ],
  },
  {
    slug: "restaurant-pos",
    title: "Connecting the till, kitchen and stockroom",
    project: "Bolt Restaurant",
    projectHref: "/work/11-bolt-restaurant/",
    text: "A restaurant order moves quickly, but it touches several systems. My Bolt Restaurant work connected POS behavior with kitchen tickets, location stock, reporting and replenishment.",
    sections: [
      { heading: "The front counter", body: "The POS needed configurable receipts, employee restrictions and mobile authentication and order APIs. Kitchen displays and tickets kept the next step visible to the team preparing the order." },
      { heading: "Behind the counter", body: "Location-based stock visibility and stock alerts brought inventory into the same flow. Demand could then lead to transfers or manufacturing orders, while FBR reporting automation handled a separate reporting requirement." },
    ],
  },
  {
    slug: "odoo-migration",
    title: "Moving an Odoo system from 16 to 19",
    project: "Intercompany migration",
    projectHref: "/work/3-intercompany-migration-mac-mcadams/",
    text: "Moving versions was one part of this project. The database and custom addons also had to support purchasing, attendance, invoicing and payments in the new system.",
    sections: [
      { heading: "Carry the custom work forward", body: "The migration covered the database and custom addons. Afterward, I worked on RFQ project fields, buyer task automation with duplicate prevention, an OWL attendance kiosk update and QWeb invoice reports." },
      { heading: "Keep the companies connected", body: "The intercompany side included invoice and payment automation. This work mattered because a version upgrade is only useful when the day-to-day workflows still make sense in the new release." },
    ],
  },
] as const;
