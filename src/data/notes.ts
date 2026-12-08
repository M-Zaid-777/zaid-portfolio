import { projects } from "./projects";

type ProjectNote = {
  projectSlug: string;
  slug?: string;
  title: string;
  text: string;
  work: string;
  sections: { heading: string; body: string }[];
};

const projectNotes: ProjectNote[] = [
  {
    projectSlug: "1-fresh-meat",
    slug: "barcode-traceability",
    title: "Following a product from receipt to delivery",
    text: "Fresh Meat needed to track variable weight products from supplier scans to the cartons and pallets sent to customers.",
    work: "I extended Odoo 19 Manufacturing and Inventory so warehouse staff could scan supplier labels at receipt, track product lots across cartons and pallets, and work in units such as kilograms and cartons. I also built out the packing station, supplier onboarding and B2B quick ordering, and worked on Fresho order imports and Track-POD delivery planning.",
    sections: [
      {
        heading: "Capture weight as cartons are packed",
        body: "The packing station supports manual weight entry and scale readings. I worked on carrying weights into carton transfers and printing GS1 carton labels. I also built and tested parts of the Windows bridge that connects Odoo with an ESPERA checkweigher and labeler.",
      },
      {
        heading: "Carry the order through to dispatch",
        body: "Wholesale customers could order by kilogram or carton and choose from available delivery dates. The Fresho connector handled order quantities and pack conversion, while Track-POD work included keeping planned deliveries and picked quantities in sync.",
      },
    ],
  },
  {
    projectSlug: "11-bolt-restaurant",
    slug: "restaurant-pos",
    title: "Connecting the till, kitchen and stockroom",
    text: "Bolt Restaurant’s Odoo 16 point of sale carried work from order entry through kitchen preparation, stock replenishment and tax reporting.",
    work: "I extended Odoo’s point of sale with configurable receipts, kitchen screens and employee permissions for actions like closing a session or applying a discount. I also built mobile APIs for sign-in, order creation and stock information, and automated submission of POS orders to Pakistan’s Federal Board of Revenue.",
    sections: [
      {
        heading: "Give each station the right information",
        body: "Kitchen display screens and order tickets gave cooks and prep staff a view of what to make. At the till, configured product cards showed stock for the relevant warehouse location, so staff could check availability while taking orders.",
      },
      {
        heading: "Turn stock demand into a next step",
        body: "I added minimum and maximum quantity alerts in Odoo Discuss and a way to request stock from the POS. The request could create a transfer or a manufacturing order depending on how the item was replenished.",
      },
    ],
  },
  {
    projectSlug: "3-intercompany-migration-mac-mcadams",
    slug: "odoo-migration",
    title: "Moving an Odoo system from 16 to 19",
    text: "The upgrade covered both the database and the custom purchasing, attendance and finance workflows teams used every day.",
    work: "I worked on the Odoo 16 to 19 database migration and adapted custom addons for newer Odoo releases. The work covered purchase quote fields, buyer task automation, the attendance kiosk, maintenance assignments and invoice reports, alongside intercompany sales, invoices and payments.",
    sections: [
      {
        heading: "Make the buyer’s next step clear",
        body: "Requests for quotation gained project and buyer fields. Sending a purchase order could create an activity for the assigned buyer, with duplicate checks to avoid repeated reminders. I also added controls over who could send purchase orders.",
      },
      {
        heading: "Restore the small details people rely on",
        body: "I updated the attendance kiosk to show all employees on one screen, refresh automatically and display times in the relevant time zone. Maintenance assignments gained employee email validation, and the invoice layout gained a payment terms and remittance area.",
      },
    ],
  },
  {
    projectSlug: "2-dtf-transfer-management-jake-owen",
    title: "Choosing and pricing print variants in bulk",
    text: "A team selling direct-to-film transfers needed a faster way to choose logo variants and price them consistently on sales orders.",
    work: "I built Odoo 18 sales tools for selecting multiple print variants, checking stock and calculating prices by quantity and print area. Customer defaults and logo filters helped sales staff pick the right products, while due dates, QR labels and CSV support helped hand off orders. The updated workflow was deployed to the live database.",
    sections: [
      {
        heading: "Narrow the list before adding items",
        body: "The selection wizard waits for staff to apply filters before loading variants. It shows images, attributes and available stock, and adds only the checked items with valid quantities. The logo picker can also use a customer’s previous orders to make repeat purchases easier.",
      },
      {
        heading: "Keep prices and order documents aligned",
        body: "A customer’s default pricelist can carry onto the sales order. Logo dimensions determine which area pricing rule applies, and sales staff can update due dates and references as orders change. I also adjusted order and invoice PDFs to reflect the workflow.",
      },
    ],
  },
  {
    projectSlug: "4-oneeightyone-theme-stefan",
    title: "Giving website editors reusable page sections",
    text: "The OneEightyOne lighting site needed consistent page layouts that staff could edit in the Odoo website builder.",
    work: "I built an Odoo 19 theme with a shared SCSS design system and more than 15 responsive QWeb sections for the homepage, About page, project showcases and careers. I created reusable page layouts, product navigation and carousels, then tested updates in the Odoo.sh website environment.",
    sections: [
      {
        heading: "Build new pages from familiar pieces",
        body: "Shared typography, spacing and breakpoints kept the sections consistent. Editors could use page templates and choose between product navigation layouts, including a menu with category links and a grid of product cards.",
      },
      {
        heading: "Keep dynamic content working in the theme",
        body: "The showcase included category navigation and a hero carousel. I also moved the careers widget to Odoo 19’s interaction framework and checked that live job listings could load inside the new layout.",
      },
    ],
  },
  {
    projectSlug: "5-liveinhelper-raza-hasan",
    title: "Connecting contracts, webinars and contact records",
    text: "LiveInHelper needed actions in its own dashboard to carry through to Odoo Sign and CRM.",
    work: "I connected the LiveInHelper admin dashboard to Odoo Sign so staff could start a signing request without reentering contract and recipient details. I also updated contact APIs and webinar registration so confirmation emails, calendar invites and CRM records followed the same workflow.",
    sections: [
      {
        heading: "Start signing from the existing dashboard",
        body: "The signing integration supports single sign-on and lets dashboard staff trigger contract creation or reuse an existing contract when appropriate. I also worked on contact creation and archiving so those actions could be initiated through the integration.",
      },
      {
        heading: "Give attendees a calendar entry and staff a CRM record",
        body: "Webinar emails could include an ICS calendar invitation, with support for adding the event to Google Calendar. Sending an invitation also updated the relevant CRM registration and campaign information.",
      },
    ],
  },
  {
    projectSlug: "6-field-service-arthur-edelhoff",
    title: "Keeping service tasks and documents connected",
    text: "The field service changes made it easier to follow jobs and their subtasks while keeping supporting documents close to the work.",
    work: "I combined field service and project changes in an Odoo 18 module. It covered duplicate task prevention, consistent project naming and numbering, subtask visibility, chatter access and links between task attachments and Odoo Documents. I also worked on service filters for sales orders and contact details on CRM leads.",
    sections: [
      {
        heading: "Keep job records easy to follow",
        body: "Dynamic names and sequences gave projects a consistent reference. I worked on avoiding duplicate tasks and making relevant subtasks visible inside the project so staff could find follow-up work.",
      },
      {
        heading: "Make related information easier to reach",
        body: "The module connected task attachments to Documents and adjusted access behavior around related records. On the sales side, I added service selection filters and a way to copy facility contact details into a lead.",
      },
    ],
  },
  {
    projectSlug: "7-boomin-autos",
    title: "Tracking dispatch receipts and printing branded invoices",
    text: "Boomin Autos needed a register for incoming and outgoing receipts and an invoice PDF that reflected its own layout.",
    work: "I built an Odoo dispatch receipt register with separate records and views for incoming and outgoing receipts. I also created a branded invoice PDF with a custom header, item and payment sections, and a clear outstanding balance.",
    sections: [
      {
        heading: "Separate incoming and outgoing activity",
        body: "Each receipt direction had its own model and views. I set up access rules and checked the register so users could record or review the appropriate type of dispatch activity.",
      },
      {
        heading: "Make the payment information easy to find",
        body: "The invoice template groups line items, totals, payment details and the balance into distinct areas. I carried the client’s artwork, watermark and page numbering into the report layout.",
      },
    ],
  },
  {
    projectSlug: "8-helpdesk-invoicing-tim-saxen",
    title: "Turning helpdesk time entries into monthly invoices",
    text: "Support staff needed to record time against the right customer project and send invoices that explained the work behind the charges.",
    work: "I extended Odoo Helpdesk so ticket time entries could identify the customer project and distinguish on-site from remote work. I customized monthly invoice generation and PDFs to show itemized timesheets, group work by employee and apply discounts based on the trainee’s year. Billing updates were deployed to the live database.",
    sections: [
      {
        heading: "Record billable work at the ticket",
        body: "Staff could select a relevant customer project on a time entry. Recording where the work happened alongside the project gave the billing workflow the detail it needed when grouping entries.",
      },
      {
        heading: "Show how the charge was put together",
        body: "I used Odoo’s existing invoice line discount field for year-based trainee discounts and adjusted the PDF to group work by employee. I also corrected German translation settings and refined the report layout after feedback.",
      },
    ],
  },
  {
    projectSlug: "9-rom-website-helpdesk",
    title: "Routing website requests into Helpdesk and CRM",
    text: "ROM needed a quote form that guided customers through the right questions and gave support staff usable records.",
    work: "I built and refined Odoo website forms for quotes and support requests. The forms map submitted details and attachments into Helpdesk tickets, CRM leads and contacts, with different views for selected support teams. I also corrected the ticket confirmation, ticket view and return-to-home flows.",
    sections: [
      {
        heading: "Ask for the details that fit the request",
        body: "Conditional fields show different questions based on what the customer selects. I updated contact and address mapping, fixed attachment submission and adjusted the confirmation so the customer can see the created ticket number.",
      },
      {
        heading: "Check what happens after submission",
        body: "I checked the form and its ticket and homepage links in the deployed environments. The updates went to staging and production in stages, so I could check the submitted record and the next page the customer would see.",
      },
    ],
  },
  {
    projectSlug: "10-big-jerry-s-fencing",
    title: "Keeping customer conversations with the order",
    text: "At Big Jerry’s Fencing, I brought text messages and outbound email into the Odoo records the sales team already used.",
    work: "I connected Vonage and Microsoft Outlook to Odoo so the sales team could follow conversations from customer records and sales orders. I also built a Chart.js dashboard with tiles and charts for leads, quotations, orders and invoices.",
    sections: [
      {
        heading: "Text messages in both directions",
        body: "Staff could send and receive texts through Vonage from Odoo. The message history showed the direction and status of each text alongside the customer or order, giving the next person a place to pick up the conversation.",
      },
      {
        heading: "Email from Outlook",
        body: "The email integration fetched outbound messages from Outlook’s Sent Items and displayed them on the matching sales and contact records. Someone opening a quote in Odoo could see what had already been sent.",
      },
    ],
  },
  {
    projectSlug: "12-kitab-house",
    title: "Carrying book and box numbers from purchase to receipt",
    text: "Kitab House’s warehouse setup followed the way the team physically stored books, down to individual shelf locations.",
    work: "I modeled shelves, racks, sections and individual locations in Odoo and adjusted location search for that hierarchy. On the purchasing side, I added an Excel import for order lines, exchange-rate recalculation and a way to carry box numbers into incoming receipts.",
    sections: [
      {
        heading: "Identify boxes as they arrive",
        body: "The purchase workflow used lot or serial records to represent box numbers. Confirming a purchase order carried those identifiers onto the incoming receipt, where warehouse staff could see which boxes belonged to the shipment.",
      },
      {
        heading: "Show the stock that matters at the till",
        body: "Product cards showed quantities for the location configured on the POS. I also added minimum and maximum stock alerts in Odoo Discuss and employee restrictions for changing prices, giving discounts and closing the till.",
      },
    ],
  },
  {
    projectSlug: "13-ecozohm",
    title: "Following an EcoZohm order from portal to shipment",
    text: "A sales order placed through the EcoZohm portal could start purchasing, project work and shipping in Odoo.",
    work: "I built a customer portal where users could generate sales orders directly. I connected Sales to purchasing and project tasks, then integrated EasyPost so the fulfillment team could calculate shipping rates, create labels and track shipments from Odoo.",
    sections: [
      {
        heading: "Start purchasing when Sales confirms an order",
        body: "Confirming a sales order triggered purchase order creation. The Project integration could also create a task from the sales order, giving operations a record for the work that followed.",
      },
      {
        heading: "Prepare the shipment with EasyPost",
        body: "EasyPost supplied shipping rates and generated labels through its API. The same integration brought tracking into Odoo so staff could follow the shipment after it left.",
      },
    ],
  },
  {
    projectSlug: "14-lotus-trading-ltd",
    title: "Tracking which raw materials each product consumes",
    text: "Lotus Trading needed to see material usage by product when manufacturing drew from several raw materials.",
    work: "I extended Odoo Inventory to record material consumption at the product level. The work covered scenarios with several raw materials and connected that detail to stock movements and internal transfers.",
    sections: [
      {
        heading: "See consumption at the level of the product",
        body: "A manufactured item can use several inputs, each with its own stock quantity. The customization let the team track consumption for those inputs together while keeping the record of what was used for each product.",
      },
      {
        heading: "Follow inventory movement",
        body: "The product detail also gave staff a way to review the affected stock movements. That visibility supported internal transfers when materials needed to move between stock locations.",
      },
    ],
  },
  {
    projectSlug: "15-ektefa-hrms-integration",
    title: "Turning Ektefa payroll into Odoo journal entries",
    text: "The Ektefa integration brought payroll details into Accounting with an Odoo log for reviewing each import.",
    work: "I built an API integration from Ektefa’s payroll and HR system to Odoo Accounting. It created journal entries for salaries, loans, allowances and deductions and made the integration activity visible to authorized users.",
    sections: [
      {
        heading: "Carry each kind of payroll amount",
        body: "A payroll run can include adjustments such as loan deductions and allowances along with regular salary. The integration used those components to create the corresponding accounting entries in Odoo.",
      },
      {
        heading: "Give accounting staff a record of the import",
        body: "I added a module for storing and reviewing API activity and data imports. User access controlled who could see those records, giving authorized staff a place to trace how data reached Accounting.",
      },
    ],
  },
  {
    projectSlug: "16-renewell-water-co",
    title: "From a subscription page to a reconciled payment",
    text: "Renewell’s subscription work connected the website experience to direct debit collection and Odoo Accounting.",
    work: "I built responsive Odoo subscription pages that matched Renewell Water Co.’s branding. I integrated GoCardless for recurring charges and one-time direct debits, with automatic payment reconciliation in Odoo.",
    sections: [
      {
        heading: "Set up payments from the website",
        body: "The subscription pages adapted to different screen sizes. GoCardless handled the two payment patterns in the workflow, whether the customer was setting up a recurring subscription or making a single direct debit payment.",
      },
      {
        heading: "Bring the payment back into the books",
        body: "The accounting part of the integration reconciled collected payments in Odoo. This connected the customer’s payment to the accounting records used to track what had been collected.",
      },
    ],
  },
  {
    projectSlug: "17-visioedge-hr-one",
    title: "Routing leave requests and task updates through Odoo",
    text: "The HR One integration tied time-off approvals and project assignments to the people responsible for them.",
    work: "I integrated HR One with Odoo and built time-off workflows that considered user roles and project assignments. I also implemented project task allocation based on employee availability and used Firebase for updates and push notifications.",
    sections: [
      {
        heading: "Route a leave request",
        body: "An employee’s time-off request needed to reach someone with authority to approve or reject it. The approval workflow considered the reviewer’s role and project assignment when handling that decision.",
      },
      {
        heading: "Keep people informed when work changes",
        body: "Employee availability informed who could take on a project task. Firebase supplied live updates and push notifications so people could receive changes to requests and assignments as the workflow progressed.",
      },
    ],
  },
  {
    projectSlug: "18-returnme-24",
    title: "Making sales progress easier to follow in Odoo Online",
    text: "ReturnMe 24 used Odoo Studio to show sales work in a board view and trigger actions when workflow conditions were met.",
    work: "I customized ReturnMe 24’s sales order workflow in Odoo Online using Studio. The work combined a clearer Kanban board for reviewing progress with rules for status updates, notifications and document generation.",
    sections: [
      {
        heading: "Show where orders stand",
        body: "I updated the Kanban views so sales staff could review orders by their place in the workflow. The board presented that overview without requiring staff to open orders one at a time.",
      },
      {
        heading: "Connect order conditions to actions",
        body: "I set up Studio automation rules to act when configured sales conditions were met. Depending on the rule, Odoo updated a status, sent a notification or generated a document.",
      },
    ],
  },
  {
    projectSlug: "19-tti-testing-laboratories",
    title: "Linking laboratory operations with attendance and leave",
    text: "TTI’s Odoo rollout covered core business operations and gave employees a portal for their own time-off requests.",
    work: "I led an Odoo implementation covering sales, purchasing, accounting, recruitment, HR and payroll. I integrated ZKT biometric attendance devices and developed a portal where employees could submit time-off requests and check their leave balances.",
    sections: [
      {
        heading: "Record attendance from the clock",
        body: "The ZKT integration delivered clock events into Odoo so attendance and work hours could be tracked alongside employee records. I also worked on workflows that followed employees from recruitment through payroll.",
      },
      {
        heading: "Put leave information within reach",
        body: "The employee portal let staff see their available leave and submit requests from the same place. HR could work with those requests inside Odoo while employees handled the initial submission themselves.",
      },
    ],
  },
  {
    projectSlug: "20-quran-academy",
    title: "Adapting Odoo to a nonprofit’s daily work",
    text: "Quran Academy needed Odoo workflows for donor funds and internal elections alongside its staff and accounting operations.",
    work: "I customized Odoo for a nonprofit educational institution whose operations included donations, staff management and internal elections. The work covered fund tracking and allocation, HR and payroll configuration, and adjustments to accounting and contact records for nonprofit reporting.",
    sections: [
      {
        heading: "Follow donations through allocation",
        body: "I refined donation management so the academy could track incoming donations, record how donor funds were allocated and report on those allocations. Accounting and contact changes supported the records behind that workflow.",
      },
      {
        heading: "Support staff and internal decisions",
        body: "HR and Payroll were adapted to the academy’s staff roles and compensation structures. I also customized its election workflow so the organization could manage internal votes and keep a record of the process.",
      },
    ],
  },
  {
    projectSlug: "21-visiomate-erp",
    title: "Comparing planned hours with time logged on projects",
    text: "Visiomate’s internal ERP reports showed how logged time compared with the hours allocated to project tasks.",
    work: "I built APIs for recruitment data, the CRM pipeline, newsletter signup, events and account authentication. I also added support for teams on job positions and created project reports that compared timesheets with allocated and additional hours.",
    sections: [
      {
        heading: "Review hours by employee",
        body: "The detailed report grouped project tasks by employee. For each task, the view showed time recorded on timesheets, the allocated hours and any additional hours used so reviewers could see where the difference came from.",
      },
      {
        heading: "Review a project as a whole",
        body: "A second report grouped tasks by project and combined the figures for the employees assigned to it. This gave reviewers a summary of employee progress across the project alongside the detailed task view.",
      },
    ],
  },
  {
    projectSlug: "22-blue-c-mobile",
    title: "Following Aradial invoices through import and delivery",
    text: "Blue C Mobile’s Odoo 15 integration used an import log to follow Aradial invoices, credit notes and payments into Accounting.",
    work: "I connected Aradial billing with Odoo 15 and scheduled the retrieval of invoices, credit notes and payments. The workflow used import records with status updates, then posted invoices and emailed them to customers with PDF and Excel attachments.",
    sections: [
      {
        heading: "Track incoming records by invoice number",
        body: "The integration recorded each Aradial invoice number in a custom Odoo log. The scheduled job retrieved the billing details, and the log status showed how the import progressed as Odoo created the accounting records.",
      },
      {
        heading: "Deliver the posted invoice",
        body: "After processing, Odoo posted the invoice and sent it to the customer by email. The PDF and Excel copies let the recipient read the invoice and work with the underlying figures.",
      },
    ],
  },
  {
    projectSlug: "23-mushq",
    title: "Requesting stock from another shop at the till",
    text: "Mushq’s upgraded point of sale gave staff a way to ask another store for stock and follow the request into Inventory.",
    work: "I migrated Mushq’s custom addons from Odoo 14 to 16 and built an inter-store stock request flow in the POS. I also adapted receipts and applied pricelist discounts to individual POS order lines.",
    sections: [
      {
        heading: "Notify the store that can supply the item",
        body: "A shop could raise a stock request through its POS. The other store received a pop-up at its till, where the request could be handled as part of the shop’s normal work.",
      },
      {
        heading: "Create the transfer when the request is complete",
        body: "Completing the request created an inventory transfer to supply the requesting store. That gave the stock movement an Inventory record tied to the request that began at the till.",
      },
    ],
  },
  {
    projectSlug: "24-qking-shop",
    title: "Making variants and local stock visible at the till",
    text: "QKing Shop’s POS changes gave stores control over the sales screen, including how cashiers found product variants and checked availability.",
    work: "I customized QKing Shop’s Odoo 16 point of sale with configurable product screens, controls, categories and receipts. I added a grid for product variants and displayed stock quantities for the configured location on product cards.",
    sections: [
      {
        heading: "Pick a variant without leaving the sales screen",
        body: "Selecting a product could open a pop-up grid of its variants. The till could also use vertical lists for categories and action buttons, depending on how the store configured its sales screen.",
      },
      {
        heading: "Check availability for the store",
        body: "Product cards used the configured stock location to show the quantity relevant to that till. A cashier could check availability where the sale was being made while selecting the customer’s item.",
      },
    ],
  },
  {
    projectSlug: "25-italian-mall",
    title: "Running retail and accounting by branch",
    text: "Italian Mall needed branch information to carry through from the checkout counter to purchasing, payments and reporting.",
    work: "I customized Odoo retail and accounting for a business with multiple branches. The point of sale (POS) sent orders to Pakistan’s Federal Board of Revenue by branch, and purchasing teams could specify a destination warehouse for each order line. I also built cheque payment workflows and branch reports in PDF and Excel.",
    sections: [
      {
        heading: "At the checkout counter",
        body: "A product could have multiple barcodes to represent different quantities, prices or units of measure. I added a price checker, employee controls and receipt formats for different uses, including tax receipts and branch or session summaries.",
      },
      {
        heading: "From vendor bills to branch reports",
        body: "The accounting work covered post-dated cheques, payments across multiple vendor bills and withholding tax. Branch reporting gave finance and operations separate views of sales, purchases, payments and inventory.",
      },
    ],
  },
  {
    projectSlug: "26-multan-chemical-limited",
    title: "Following gas and cylinder sales through Odoo",
    text: "The workflow carried cylinder identifiers and order details into the records warehouse and finance teams use.",
    work: "I customized how Odoo prices gas and cylinders on sales documents, tracks cylinders by serial number during stock movements and carries order information into inventory and invoicing. I also extended analytic accounting and post-dated cheque payments to support branch operations.",
    sections: [
      {
        heading: "Connecting prices and physical stock",
        body: "Pricelists controlled unit prices for gas and cylinder products. Serial tags from sales and purchase orders appeared on the associated warehouse transfers, where staff could identify the cylinders being moved.",
      },
      {
        heading: "Keeping branch context in finance",
        body: "I carried relevant sales and purchase fields through to stock and invoice forms. Analytic allocations recorded branch context, while payments across vendor bills accounted for withholding tax and cheque book records.",
      },
    ],
  },
  {
    projectSlug: "27-zatca-e-invoicing-b2b-b2c",
    title: "Connecting Odoo invoices to Saudi e-invoicing",
    text: "The integration linked invoice details in Odoo Accounting and POS with the formats and authentication ZATCA requires.",
    work: "I developed an Odoo integration with Saudi Arabia’s Zakat, Tax and Customs Authority (ZATCA) for business and consumer invoices. The work covered invoice XML, API communication, certificate requests, digital signatures and QR codes on consumer POS receipts.",
    sections: [
      {
        heading: "Representing what the customer pays",
        body: "I adjusted XML generation for invoices with advance payments or an overall discount. Those cases needed their own handling so the electronic invoice could represent the same amounts as the Odoo document.",
      },
      {
        heading: "Connecting accounting and checkout",
        body: "The integration provided configuration within Odoo for communicating with ZATCA. At checkout, it added the consumer invoice QR code to the printed POS receipt.",
      },
    ],
  },
  {
    projectSlug: "28-shahina-co-logistics",
    title: "Connecting a logistics portal with Odoo sales",
    text: "Shahina’s logistics portal paired role-specific dashboards with an Odoo sales integration and printable reports.",
    work: "I built a responsive Django application for Shahina’s logistics services. It gave administrators, sales staff and customers their own access and dashboard views. I connected the application to Odoo’s sales workflows and added PDF reports.",
    sections: [
      {
        heading: "A dashboard for each role",
        body: "I used Bootstrap for the interface and Chart.js for dashboard graphs. Summary tiles and charts made key information available in the web app, while role-based access determined what each group could see.",
      },
      {
        heading: "The link to Odoo",
        body: "The web application communicated with Odoo through XML-RPC. This connected the web experience to the existing sales process and supported PDF reports for use outside the dashboard.",
      },
    ],
  },
  {
    projectSlug: "29-obika-restaurant",
    title: "Taking restaurant orders from the till to dispatch",
    text: "Obika’s Odoo setup gave dine-in, takeaway and delivery orders different paths after the cashier entered them.",
    work: "I customized Obika’s Odoo POS for dine-in, takeaway and delivery. I built a kitchen display that received POS orders and added a way to turn delivery orders into sales orders for dispatch riders. I also created a responsive English and Arabic e-commerce storefront connected to Odoo.",
    sections: [
      {
        heading: "Getting orders to the kitchen",
        body: "The kitchen screen loaded orders from the point of sale and refreshed as order information became available. The display gave kitchen staff a place to follow orders while the cashier continued serving customers.",
      },
      {
        heading: "Handling delivery and online browsing",
        body: "A delivery order could move from the POS into an Odoo sales order for the assigned rider. The storefront used Odoo’s product catalog and let customers browse in English or Arabic on different screen sizes.",
      },
    ],
  },
  {
    projectSlug: "30-amber-coffee-restaurant",
    title: "Adapting Odoo’s storefront and kitchen screen",
    text: "Amber Coffee needed a bilingual storefront for customers and a kitchen display suited to restaurant service.",
    work: "I built a responsive Odoo storefront for Amber Coffee with English and Arabic product pages. I also customized the existing Odoo kitchen display addon to fit how staff worked during service.",
    sections: [
      {
        heading: "Two screens for different parts of the restaurant",
        body: "The storefront uses the Odoo catalog and adapts to different screen sizes so customers can browse in either language. The kitchen display serves the staff preparing orders during service.",
      },
    ],
  },
  {
    projectSlug: "31-oracle-accounting-integration",
    title: "Bringing Oracle accounting documents into Odoo",
    text: "The integration automated the creation of three accounting document types in Odoo from Oracle data.",
    work: "I integrated Oracle APIs with Odoo Accounting so Oracle records could generate invoices, credit notes and debit notes in Odoo. That put billing and adjustment documents in the system used for reporting.",
    sections: [
      {
        heading: "Carry adjustments with the invoices",
        body: "An integration that imports invoices alone leaves an incomplete view of billing. I included credit and debit notes so the Odoo records could reflect adjustments as well as the original charges.",
      },
    ],
  },
  {
    projectSlug: "32-riyal-motors-repair",
    title: "Reporting on repairs, parts and service revenue",
    text: "Riyal Motors needed to track how repairs and the associated stock activity contributed to different service lines.",
    work: "I added analytic distributions to Odoo Repair and Inventory so staff could allocate repair and stock activity for reporting. I also built reports for repairs, sales, leases and subscriptions, plus dashboards for service revenue.",
    sections: [
      {
        heading: "Adding context to repairs and stock",
        body: "Analytic distributions let staff associate a repair or inventory transaction with the relevant reporting categories. I added the support in both apps so the information could be recorded wherever the work happened.",
      },
      {
        heading: "Viewing different service models",
        body: "Repair and sales reports covered the workshop side. Lease and subscription reports covered recurring arrangements, and custom dashboards let the team view revenue by service model.",
      },
    ],
  },
  {
    projectSlug: "33-zgh-enterprise-reporting",
    title: "Showing analytic allocations in the General Ledger",
    text: "ZGH’s finance team needed to see analytic distributions and other reporting fields in the Odoo Enterprise General Ledger.",
    work: "I extended the Odoo Enterprise General Ledger to display analytic distributions and additional reporting fields requested by the finance team.",
    sections: [
      {
        heading: "Read the allocation with the transaction",
        body: "An analytic distribution shows how an accounting entry is split across reporting categories. Displaying that information alongside the entry lets the finance team see the allocation in the ledger during review.",
      },
    ],
  },
  {
    projectSlug: "34-byte-erp-odoo-20-migration",
    title: "Preparing a custom Odoo addon suite for a version upgrade",
    text: "I used an isolated environment to work through compatibility issues across 39 addons before Odoo 20 acceptance testing.",
    work: "I audited a suite of 39 Odoo 18 Community addons for Odoo 20, covering CRM, projects, HR, dashboards, reports and integrations. I updated code that relied on older framework behavior, corrected access rules and added regression tests for selected workflows.",
    sections: [
      {
        heading: "Follow dependencies across addons",
        body: "Changes to shared messaging APIs affected project and portal chatter, while time off features depended on other HR modules. I checked those relationships as I adapted the individual addons and verified selected installations on isolated databases.",
      },
      {
        heading: "Separate compatibility from acceptance",
        body: "The repeatable environment lets the team revisit module installation, frontend assets and individual workflows after a change. Some targeted checks passed, and full Odoo 20 acceptance testing is still pending.",
      },
    ],
  },
  {
    projectSlug: "35-ai-policy-extraction-broker-review",
    title: "Giving brokers a way to check AI extracted policy data",
    text: "The review screen places the source policy beside extracted values so the broker can check them before approval.",
    work: "I developed an Odoo 19 workflow that classifies insurance documents and drafts policy details such as coverage and limits. Brokers can compare those values with the uploaded document, correct them and approve them through the existing Master Policy process.",
    sections: [
      {
        heading: "Make mismatches visible",
        body: "The review flags a named insured mismatch so the broker can compare the document with the policy record. If the broker proceeds despite the warning, the workflow records the reason for that decision.",
      },
      {
        heading: "Review the key pages first",
        body: "The extraction prioritizes pages with declarations and limits. It checks the remaining pages in the background and offers extra values as suggestions so the broker can review them without losing values they already confirmed.",
      },
    ],
  },
  {
    projectSlug: "36-odoo-platform-operations-recovery",
    title: "Checking that Odoo can recover from backups",
    text: "A recovery rehearsal brought the database, attachments and Odoo service back together in an isolated environment.",
    work: "I reviewed access, monitoring and recovery for an Odoo platform hosted on DigitalOcean. I checked the encrypted backups for the database and filestore, revised retention and documented the checks needed before production handover.",
    sections: [
      {
        heading: "Keep the database and files together",
        body: "Odoo keeps references to attachments in the database and can store their actual files separately. I checked the database and filestore backup pair so recovery would account for both parts.",
      },
      {
        heading: "Rehearse recovery away from production",
        body: "I tested booting a separate copy from a snapshot and checked health monitoring and capacity alerts. The rehearsal informed the handover checklist, which still included coordinated checks in production.",
      },
    ],
  },
  {
    projectSlug: "37-warehouse-ftp-integration",
    title: "Exchanging orders and stock updates with a warehouse",
    text: "The file exchange sends sales orders to the warehouse and returns stock quantities to a dedicated location in Odoo.",
    work: "I connected Odoo sales order exports to the warehouse's FTP file exchange and verified the return flow for inventory updates. Incoming SKUs are matched to product variants, with missing products created so their quantities can be recorded.",
    sections: [
      {
        heading: "Check the order file against the warehouse format",
        body: "I compared the outgoing CSV with the warehouse specification and checked several sales orders to see how their data appeared in the file.",
      },
      {
        heading: "Bring stock back to the right location",
        body: "The import writes quantities to the dedicated warehouse location. Chatter messages record sync activity in Odoo so users can see that an update took place.",
      },
    ],
  },
  {
    projectSlug: "38-navicare-sales-order-workspace",
    title: "Putting delivery and procurement details on the sales order",
    text: "The workspace lets staff review the details needed to fulfill a sale from the same Odoo order they already use.",
    work: "I built an Odoo 19 sales order workspace that adds shipping, delivery, documents and procurement to the order form alongside the standard actions, order lines, totals and chatter. I added delivery contacts and tracking details, including space for proof of delivery.",
    sections: [
      {
        heading: "Organize documents by order",
        body: "The workspace uses document records with access rules for order files, making it possible to upload and retrieve relevant paperwork from the sales order.",
      },
      {
        heading: "Show what happened during receipt",
        body: "Procurement views surface receipts, quality checks and lot or serial information. I used sample records in a development environment to verify the upgraded addon and its views.",
      },
    ],
  },
  {
    projectSlug: "39-club-unity-pos-split-billing",
    title: "Keeping paid seats intact when releasing a POS table",
    text: "The split bill fix preserves finalized seat orders when restaurant staff release a table in Odoo 18.",
    work: "I corrected a table release flow where paid seat orders could be reset after staff split a bill. I made the sequence select the main table order predictably and remove temporary duplicate orders left by the split screen.",
    sections: [
      {
        heading: "Distinguish the table from its seats",
        body: "A split bill represents one table with separate seat orders. Choosing the parent order before release gives the action a clear target and lets finalized seat orders retain their paid state.",
      },
      {
        heading: "Revisit the sequence in a sandbox",
        body: "I added focused tests around the release behavior, updated the addon in a sandbox and checked the JavaScript changes there.",
      },
    ],
  },
  {
    projectSlug: "40-byte-erp-server-relocation",
    title: "Restoring Byte ERP on a new host",
    text: "I checked that restored Odoo records could still open their attachments and load the site's frontend assets on the new server.",
    work: "I restored Odoo 18 staging and a production candidate on Hetzner with their databases, custom addons and filestores. I checked service health, generated frontend assets and documented the path toward the separate Odoo 20 upgrade.",
    sections: [
      {
        heading: "Check the attachments against the database",
        body: "I reconciled attachment references with the files present in both restored environments. This verified a part of the move that an application startup check alone would miss.",
      },
      {
        heading: "Prepare the candidate for handover",
        body: "The host change included a move from x86 to ARM, so I reviewed the container image alongside Odoo service health. The restored candidate gave the team an environment to evaluate ahead of production cutover.",
      },
    ],
  },
];

export const notes = projectNotes.map(({ projectSlug, slug = projectSlug, ...copy }) => {
  const project = projects.find(item => item.slug === projectSlug);
  if (!project) throw new Error(`No project found for note: ${projectSlug}`);

  return {
    ...copy,
    slug,
    project: project.title,
    projectHref: `/work/${project.slug}/`,
  };
});
