/* EVLAB — переключатель языка главной страницы (ET по умолчанию, EN, RU).
   Ключ словаря — эстонский текст из разметки. Разметка не меняется: переводятся текстовые узлы,
   атрибуты placeholder / alt / aria-label / title, <title> и meta. Виджет EVA (ev-droid) — со своим словарём,
   он синхронизируется через window.evdSetLang / window.evlabSetLang. Выбор хранится в localStorage (evlab_lang). */
(function () {
  'use strict';
  var STORE = 'evlab_lang', LANGS = ['et', 'en', 'ru'];
  var DICT = {
"en": {
"EVLAB | Elektriautode veojõuakude sõltumatu audit kohalesõiduga": "EVLAB | Independent EV battery audit on site",
"EVLAB — elektriautode aku diagnostika ja SoH sertifikaat, Tallinn ja Harjumaa": "EVLAB — EV battery diagnostics and SoH certificate, Tallinn and Harju County",
"Kontrolli kasutatud elektriauto või hübriidi akut enne ostu. Täpne SoH raport ja QR-kinnitusega PDF-sertifikaat kohapeal.": "Check the battery of a used electric or hybrid car before you buy. An accurate SoH report and a PDF certificate with QR verification on site.",
"Sõltumatu EV akudiagnostika kohalesõiduga | Tallinn & Harjumaa": "Independent EV battery diagnostics on site | Tallinn & Harju County",
"Sõltumatu EV akudiagnostika kohalesõiduga | Tallinn &amp; Harjumaa": "Independent EV battery diagnostics on site | Tallinn & Harju County",
"Sõltumatu elektriautode kõrgepingeaku diagnostika ja ostueelne audit kohalesõiduga Tallinnas ja Harjumaal. Aku hinnang normiviidete UN GTR No. 22 / Euro 7 kontekstis.": "Independent high-voltage battery diagnostics and pre-purchase audit on site in Tallinn and Harju County. Battery assessment in the context of UN GTR No. 22 / Euro 7 reference limits.",
"Sõltumatu elektriautode kõrgepingeaku diagnostika ja ostueelne audit kohalesõiduga Tallinnas ja Harjumaal. SoH sertifikaat kohapeal ligikaudu 15 minutiga.": "Independent high-voltage battery diagnostics and pre-purchase audit on site in Tallinn and Harju County. SoH certificate on site in about 15 minutes.",
"Elektriautode veojõuakude": "EV traction batteries",
"sõltumatu audit": "independent audit",
"kohalesõiduga": "on site",
"EVLAB": "EVLAB",
"BATTERY HEALTH": "BATTERY HEALTH",
"EVLAB — Battery Health": "EVLAB — Battery Health",
"GVKFORGE OÜ": "GVKFORGE OÜ",
"EV": "EV",
"LAB": "LAB",
"Mobiilne EV akudiagnostika": "Mobile EV battery diagnostics",
"Teenused": "Services",
"Hinnad": "Pricing",
"Sertifikaadi kontroll": "Certificate check",
"Eelised": "Benefits",
"Kontakt": "Contact",
"Telli diagnostika": "Book diagnostics",
"Telli aku diagnostika": "Book battery diagnostics",
"Normiviide: UN GTR No. 22 / Euro 7": "Reference: UN GTR No. 22 / Euro 7",
"Normiviide": "Reference",
"Normiviide (orientiir)": "Reference (guideline)",
"UN GTR 22 (viide)": "UN GTR 22 (reference)",
"UN GTR No. 22 / Euro 7 tehniline võrdlusorientiir": "UN GTR No. 22 / Euro 7 technical reference",
"Täielik kõrgepingeaku telemeetria:": "Full high-voltage battery telemetry:",
"SoH jääkmahtuvus": "SoH remaining capacity",
", elementide tasakaal koormuse all, dünaamiline": ", cell balance under load, dynamic",
"SAG-test täisgaasil": "SAG test at full throttle",
"ning digitaalne PDF-akt": "and a digital PDF report",
"Auto24 kuulutusele ja liisingule": "for Auto24 listings and leasing",
"Täpne riistvara": "Precise hardware",
"Iga elemendi pinge": "Voltage of every cell",
"Otsene BMS telemeetria": "Direct BMS telemetry",
"Kiirus": "Speed",
"Raport ligikaudu 15 min": "Report in about 15 min",
"PDF kohe e-mailile ja QR": "PDF straight to e-mail, plus QR",
"Sõltumatus": "Independence",
"Erapooletu hinnang": "Impartial assessment",
"Ei tegele automüügiga": "We do not sell cars",
"Sertifikaatide register": "Certificate register",
"Sertifikaadi digitaalne verifitseerimine": "Digital certificate verification",
"Skanneeri PDF-dokumendi turvaline QR-kood — see avab sertifikaadi kohe. Numbri saab sisestada ka käsitsi.": "Scan the secure QR code on the PDF — it opens the certificate right away. You can also type the number by hand.",
"Kontrolli sertifikaati": "Check certificate",
"Sertifikaat": "Certificate",
"Sertifikaadi number või QR-kood": "Certificate number or QR code",
"Läbipaistev diagnostika ilma varjatud tasudeta": "Transparent diagnostics, no hidden fees",
"Tuleme kokkulepitud ajaks kohale auto asukohta Tallinnas ja Harjumaal. Tulemused ja raport väljastatakse kohapeal.": "We come to the car's location in Tallinn and Harju County at the agreed time. Results and the report are issued on site.",
"Ajakulu: 10–15 minutit kohapeal": "Time: 10–15 minutes on site",
"Elementide pingevahe ΔV (norm ≤ 15 mV, lubatud ≤ 30 mV)": "Cell voltage spread ΔV (normal ≤ 15 mV, allowed ≤ 30 mV)",
"Aku tervis (SoH %) ja allesolev mahtuvus (kWh)": "Battery health (SoH %) and remaining capacity (kWh)",
"Isolatsiooni näit (kui auto BMS edastab)": "Insulation reading (if the car's BMS reports it)",
"Veakoodide (DTC) lugemine; kustutamine ainult omaniku nõusolekul": "Reading of fault codes (DTC); clearing only with the owner's consent",
"Digitaalne PDF protokoll QR-koodiga": "Digital PDF report with QR code",
"Vali ekspresstest": "Choose express test",
"Ostja lemmik / Soovitatud": "Most popular",
"Laiem sõidutest kiirendusel ja rekuperatsioonil (kuni −200 A) koos koormusanalüüsiga.": "A wider road test with acceleration and regeneration (up to −200 A) and load analysis.",
"Kõik ekspresstesti parameetrid hinnas": "All express test parameters included",
"Sõidutest täiskoormusel (kuni −200 A)": "Road test at full load (up to −200 A)",
"Pingelangu (SAG) analüüs ja nõrkade elementide tuvastus": "Voltage sag (SAG) analysis and weak-cell detection",
"Elementide sisetakistuse (mΩ) ja temperatuuride jaotus": "Cell internal resistance (mΩ) and temperature distribution",
"Hinnanguline sõiduulatus: talv (−10 °C) vs suvi (+20 °C)": "Estimated range: winter (−10 °C) vs summer (+20 °C)",
"* Kohalesõit Tallinna piires sisaldub hinnas. Harjumaal väljaspool Tallinna linna piiri lisandub kokkuleppel kütusetasu (0,50 € / km).": "* On-site visit within Tallinn is included in the price. Outside the Tallinn city limits in Harju County a fuel fee of €0.50/km is added by agreement.",
"Miks armatuurlaua näidikust (SoH) ei piisa?": "Why is the dashboard SoH reading not enough?",
"Müüjad saavad akukalibratsiooni ajutiselt nullida, kuid füüsilist koormustakistust ei saa peita.": "Sellers can temporarily reset the battery calibration, but a physical load limitation cannot be hidden.",
"Varjatud defektsed moodulid": "Hidden faulty modules",
"Illustreeriv näide (mitte konkreetse auto mõõtetulemus): seisvas autos võib näidik rääkida SoH 91%, kuid täisgaasil või talvel võib üks element langeda kiiresti.": "Illustrative example (not a measurement of a specific car): a parked car's display may show SoH 91%, but at full throttle or in winter one cell can drop quickly.",
"Pingelang koormusel (SAG): ΔV analüüs": "Voltage sag under load (SAG): ΔV analysis",
"Osturiski maandamine": "Reducing purchase risk",
"Ligikaudne turuhinnang: elektriauto aku vahetus või suur remont esinduses maksab tavaliselt": "Rough market benchmark: replacing or seriously repairing an EV battery at a dealer usually costs",
"(suuruspõhine mudelpõhine vahemik; mitte pakkumine ega hinnagarantii). 135-eurone audit hoiab ära katastroofilise ostuvea või annab tugeva aluse hinnalanguseks.": "(a rough model-based range; not an offer or price guarantee). A €135 audit helps avoid a costly buying mistake or gives a solid basis for a price reduction.",
"Sõltumatu ostueelne hinnang": "Independent pre-purchase assessment",
"Kiirem ja kindlam müük Auto24-s": "Sell faster and with confidence on Auto24",
"Müüjana saad dokumenteeritud hinnangu aku seisundile normiviite (UN GTR 22 / Euro 7) kontekstis; see ei asenda tootja omologatsiooni ega garantiid. Ostjale tähendab see läbipaistvust.": "As a seller you get a documented assessment of the battery condition in the context of the reference (UN GTR 22 / Euro 7); it does not replace the manufacturer's homologation or warranty. For the buyer it means transparency.",
"Otselink ja QR-kood kuulutuse juurde": "Direct link and QR code for the listing",
"Tuleme kohale Tallinnas ja Harjumaal": "We come to you in Tallinn and Harju County",
"Valitud teenus": "Selected service",
"Sinu nimi": "Your name",
"Telefoninumber": "Phone number",
"Registreerimismärk": "Registration plate",
"Auto mark / mudel": "Car make / model",
"Asukoht / Linnaosa": "Location / district",
"Kes juhib proovisõidul?": "Who drives during the test drive?",
"Omanik / plats": "Owner / site",
"EVLAB spetsialist": "EVLAB specialist",
"Nõustun": "I agree to the ",
"teenuse osutamise tingimustega": "terms of service",
"ja": " and ",
"ohutusreeglitega": "safety rules",
"ning olen tutvunud GVKFORGE OÜ": "and I have read the GVKFORGE OÜ",
"privaatsuspoliitikaga": "privacy policy",
"Kinnita ja saada päring": "Confirm and send request",
"Vormi saatmisega nõustute oma andmete töötlemisega teenuse osutamise eesmärgil vastavalt GDPR nõuetele.": "By submitting the form you agree to the processing of your data for providing the service in line with GDPR.",
"Mõisted ja piirangud": "Terms and limitations",
"Facebook": "Facebook",
"Telegram": "Telegram",
"Instagram — tuleb varsti": "Instagram — coming soon",
"ΔV (pingevahe)": "ΔV (voltage spread)",
"Kõrgeima ja madalaima elemendi pingevahe pakis. Norm ≤ 15 mV, lubatud ≤ 30 mV; suurem vahe viitab elementide tasakaalustamatusele või nõrgale elemendile.": "The difference between the highest and the lowest cell in the pack. Normal ≤ 15 mV, acceptable ≤ 30 mV; a bigger spread points to cell imbalance or a weak cell.",
"SAG (pingelang koormusel)": "SAG (voltage sag under load)",
"Pingelang gaasi all ja rekuperatsioonil. Näitab elemente, mis puhkeolekus näevad välja normaalsed, kuid koormuse all vajuvad teistest kiiremini.": "How far the voltage drops during acceleration and regeneration. It reveals tired or weak cells that look normal at rest but sag faster than the others under load.",
"BMS": "BMS",
"Aku juhtsüsteem: elektroonika, mis jälgib iga elemendi pinget, temperatuuri ja voolu. Telemeetria loetakse sealt; protokollis on näidatud see, mida auto BMS edastab.": "Battery management system: the electronics that monitor the voltage, temperature and current of each cell. Telemetry is read from it; the report shows what the car's BMS provides.",
"Sisetakistus (mΩ)": "Internal resistance (mΩ)",
"Elemendi takistus voolule. Kasvab vananedes ja kuumenedes; kõrge või elementide vahel erinev takistus viitab kulumisele või ülekuumenemisele.": "How strongly a cell resists current. It rises with age and heat; high or uneven resistance between cells points to wear or overheating.",
"UN GTR No. 22 / Euro 7": "UN GTR No. 22 / Euro 7",
"UN GTR No. 22 on ÜRO tehniline määrus elektriauto tõmbeaku vastupidavuse kohta; sealt pärineb 80 % jääkmahtuvuse võrdlustase. Euro 7 on EL-i määrus sõidukite heite- ja tehnonõuete kohta, mis hõlmab ka tõmbeaku vastupidavust. EVLAB kasutab neid tehnilise võrdlusorientiirina, mitte ametliku tüübikinnitusena: protokoll ei ole tootja homologatsioon.": "UN GTR No. 22 is a UN technical regulation on the in-service durability of EV traction batteries; it sets about 80% remaining capacity as the reference point. Euro 7 is the EU regulation on emissions and vehicle requirements, which also covers traction battery durability. EVLAB uses both as a technical benchmark, not as an official type approval: the report is not a manufacturer's homologation.",
"SOH": "SOH",
"Hinnang põhineb aku juhtimissüsteemi (BMS) andmetel. Diagnostikaskanner ei taga SOH-i ega aku füüsilist seisundit.": "The estimate is based on Battery Management System (BMS) data. The diagnostic scanner does not guarantee the SOH or the physical condition of the battery.",
"Pinged": "Voltages",
"Paki kogupinget võrreldakse kõigi elementide pingete summaga. Väike erinevus on normaalne; suurem erinevus märgitakse protokollis.": "Total pack voltage is compared with the sum of all cell voltages. A minor difference is normal; a larger discrepancy is noted in the report.",
"Andmed": "Data",
"Energia ja sõidumaa võivad aruandes puududa. Nominaalne energia võetakse mudeli andmetest.": "Energy and mileage may be missing from the report. Nominal energy is taken from the model data.",
"Veakoodid": "Fault codes",
"Veakoodid loetakse enne ja pärast kustutamist; ajalooliste veakoodide kustutamine tehakse ainult sõiduki omaniku (tellija) nõusolekul ja märgitakse protokollis.": "Fault codes are read before and after clearing; historical codes are cleared only with the consent of the vehicle owner (client) and recorded in the report.",
"UN GTR No. 22 ja Euro 7 piirväärtusi kasutatakse tehnilise võrdlusorientiirina; protokoll ei ole tootja homologatsioon ega ametlik tüübikinnitus.": "UN GTR No. 22 and Euro 7 limits are used as a technical reference only; the report is not the manufacturer's homologation or an official type approval.",
"Täielik protokoll ja ohutusreeglid:": "Full report and safety rules:",
"ohutus": "safety",
"Mobiilne labor kohapeal": "Mobile lab on site",
"Kas olete valmis oma auto akut kontrollima juba täna?": "Ready to check your EV battery today?",
"Fikseerige aku tegelik seisukord enne ostu või müüki.": "Verify the real battery condition before you buy or sell.",
"Mobiilne diagnostika Tallinnas ja Harjumaal. Teenindame nii eraisikuid kui ka autoparke ja automüügiplatse.": "Mobile diagnostics in Tallinn and Harju County. We serve private owners as well as fleets and car dealerships.",
"Telli tehnik": "Book a technician",
"Broneerimine telefoni teel": "Booking by phone",
"Päringud": "Requests",
"Tegevuspiirkond": "Service area",
"Tallinn, Eesti": "Tallinn, Estonia",
"Reg. nr 17623024": "Reg. no. 17623024",
"Äriregistri kood": "Business register code",
"© 2026 EVLAB": "© 2026 EVLAB",
"Privaatsuspoliitika": "Privacy policy",
"Tingimused": "Terms",
"Ohutus": "Safety",
"Google arvustused": "Google reviews",
"Küpsiste seaded": "Cookie settings",
"Kasutame Google Analyticsi küpsiseid, et mõista, kuidas veebilehte kasutatakse ja seda parandada. Analüütika lülitub sisse ainult sinu nõusolekul.": "We use Google Analytics cookies to understand how the website is used and to improve it. Analytics is switched on only with your consent.",
"Nõustun ja": "I agree",
"Kõik kontrollid selle sõiduki kohta": "All checks for this vehicle",
"Selle sõiduki kõik sertifikaadid, uuemad ees.": "All certificates for this vehicle, newest first.",
"Dünaamiline koormustest": "Dynamic load test",
"Dünaamiline koormustest (135 €)": "Dynamic load test (€135)",
"DÜNAAMILINE KOORMUSTEST": "DYNAMIC LOAD TEST",
"DÜNAAMILINE": "DYNAMIC",
"MÄÄRAMATA": "NOT SPECIFIED",
"REGISTRIS KONTROLLITUD · HOIATUS: TEST TEHTUD PAIGAL, SÕITMATA": "CHECKED IN REGISTER · WARNING: TEST DONE ON SITE, NOT DRIVEN",
"📄 Laadi alla PDF-sertifikaat": "📄 Download PDF certificate",
"PDF-faili selle sertifikaadi juures veel ei ole.": "There is no PDF file for this certificate yet.",
"📅 Broneeri kontroll": "📅 Book a check",
"🔋 Mis on SoH?": "🔋 What is SoH?",
"Kas jäid konsultatsiooni või EVLAB teenusega rahule? Sinu 5★ tagasiside aitab meid väga!": "Were you happy with the consultation or the EVLAB service? Your 5★ feedback helps us a lot!",
"Jäta tagasiside": "Leave feedback",
"Analüüsin...": "Analysing...",
"Olete hiljuti päringu saatnud. Võtame teiega peagi ühendust!": "You have recently sent a request. We will contact you shortly!",
"Oled hiljuti palju päringuid saatnud. Proovi hiljem või helista +372 5551 6666.": "You have sent many requests recently. Please try again later or call +372 5551 6666.",
"Palun kontrolli andmeid: nimi, telefon või e-post, registreerimismärk ja kinnitused.": "Please check your details: name, phone or e-mail, registration plate and confirmations.",
"Päringut ei õnnestunud saata. Palun proovi uuesti või helista +372 5551 6666.": "The request could not be sent. Please try again or call +372 5551 6666.",
"✓ Tellimus ja nõusolek kinnitatud": "✓ Order and consent confirmed",
"✓ Päring saadetud! Võtame peagi ühendust.": "✓ Request sent! We will contact you shortly.",
"Päring on juba saadetud — võtame peagi ühendust!": "The request has already been sent — we will contact you shortly!",
"· läbisõit": "· mileage",
"nt. Marko Tamm": "e.g. John Smith",
"nt. +372 5123 4567": "e.g. +372 5123 4567",
"nt. 123ABC": "e.g. 123ABC",
"nt. Tesla 3": "e.g. Tesla 3",
"nt. Mustamäe": "e.g. Mustamäe",
"Olete": "You",
"Tallinn & Harjumaa": "Tallinn & Harju County",
"Mobiilne labor": "Mobile lab",
"Sõltumatu audit": "Independent audit",
"Kõik ekspresstesti parameetrid": "All express test parameters",
"Kui suhtlus minuga ja meie teenus meeldis, oleme väga tänulikud hinnangu ja paari sõna eest Google’is või Trustpilotis!": "If you enjoyed chatting with me and our service, we would be very grateful for a rating and a few words on Google or Trustpilot!",
", sõltuvalt mudelist ja aku seisundist. 135-eurone audit aitab riske enne ostu trezvelt hinnata ja annab argumente hinnaläbirääkimiseks.": ", depending on the model and battery condition. A €135 audit helps you weigh the risks before buying and gives you solid grounds to negotiate.",
"Illustreeriv näide, mitte konkreetse auto mõõtetulemus: seisval autol võib näidik rääkida SoH 91%, kuid koormuse all võib üks element langeda 3,2 V peale ja auto läheb kaitserežiimi (Turtle Mode). Koormustest ja ΔV analüüs aitavad selle elemendi leida.": "Illustrative example, not a measurement of a specific car: a parked car's display may show SoH 91%, but under load one cell can drop to 3.2 V and the car may enter protection mode (Turtle Mode). A load test and ΔV analysis help find that cell.",
"Dokumenteeritud hinnang aku seisundile UN GTR 22 / Euro 7 orientiiri järgi annab müüjale ja ostjale ühise faktilise aluse. See ei asenda tootja omologatsiooni ega garantiid, kuid aitab kuulutust kiiremini müüa ja hinnast ausalt rääkida.": "A documented battery assessment against the UN GTR 22 / Euro 7 benchmark gives both seller and buyer a shared factual basis. It does not replace the manufacturer's type approval or warranty, but helps sell the listing faster and discuss the price honestly.",
"NÄIDIS / DEMO": "SAMPLE / DEMO",
"📄 Ava PDF-näidis": "📄 Open PDF sample",
"Testi kuupäev:": "Test date:",
"Sõiduk": "Vehicle",
"Reg. märk": "Plate",
"Läbisõit": "Mileage",
"Aku tervis (SoH)": "Battery health (SoH)",
"+3.2% üle turu keskmise": "+3.2% above market average",
"+5.1% üle turu keskmise": "+5.1% above market average",
"+3.8% üle turu keskmise": "+3.8% above market average",
"Nõrgim: #92 · 3,726 V": "Weakest: #92 · 3.726 V",
"Nõrgim: ": "Weakest: ",
"KRÜPTOGRAAFILINE DIGIALLKIRI (HMAC-SHA256):": "CRYPTOGRAPHIC DIGITAL SIGNATURE (HMAC-SHA256):",
"DEMO · Kõik näitajad on demonstratiivsed, need ei ole kellegi sõiduki mõõtetulemus. Aku tervis (SoH 93,0 %) on UN GTR 22 orientiirist (80 %) kõrgemal. Elementide pingevahe 24 mV on lubatud piires (≤ 30 mV), nõrgim element #92. Temperatuuride vahemik 3,1–4,7 °C, veakoode ei tuvastatud.": "DEMO · All figures are illustrative and are not anyone's vehicle measurement. Battery health (SoH 93.0%) is above the UN GTR 22 guideline (80%). Cell voltage spread of 24 mV is within the allowed limit (≤ 30 mV), weakest element #92. Temperature range 3.1–4.7 °C, no fault codes detected.",
"EESKUJULIK SEISUKORD: Aku üldine mahtuvus (SoH 93.8%) ja elementide tasakaal koormusel (ΔV 24.0 mV) on ideaalses seisukorras. Veakoode ega isolatsioonirikked ei tuvastatud. Sõiduk on tehniliselt heaks kiidetud ostutehinguks.": "EXCELLENT CONDITION: Overall battery capacity (SoH 93.8%) and cell balance under load (ΔV 24.0 mV) are in ideal condition. No fault codes or insulation faults detected. The vehicle is technically approved for a purchase.",
"EESKUJULIK SEISUKORD: Aku üldine mahtuvus ja elementide tasakaal koormusel vastavad tootja normidele.": "EXCELLENT CONDITION: Overall battery capacity and cell balance under load meet the manufacturer's specifications.",
"Saadan...": "Sending...",
"Palun sisesta otsingusse sertifikaadi number või skaneeri QR-kood.": "Please enter a certificate number or scan the QR code.",
"Palun sisesta sertifikaadi number kujul EV-AAAAKKPP-HHMMSS.": "Please enter the certificate number in the format EV-AAAAKKPP-HHMMSS.",
"Sertifikaati ei leitud": "Certificate not found",
"⚠️ AUTENTIMINE EBAÕNNESTUS": "⚠️ AUTHENTICATION FAILED",
"Sertifikaadi digiallkiri ei kattu või QR-koodi andmeid on muudetud. Antud telemeetriat ei saa lugeda usaldusväärseks.": "The certificate digital signature does not match, or the QR code data has been altered. This telemetry cannot be considered reliable.",
"Päringule {q} ei leitud EVLAB sertifikaatide registrist vastet. Kontrolli sertifikaadi numbrit või võta meiega ühendust.": "No match for {q} was found in the EVLAB certificate register. Check the certificate number or contact us.",
"TESTANDMED": "TEST DATA",
"Sertifikaat:": "Certificate:",
"VIN-kood": "VIN",
"Elementide ΔV": "Cell ΔV",
"Mahtuvus": "Capacity",
"Pakk": "Pack",
"Paki pinge": "Pack voltage",
"Temperatuur": "Temperature",
"Min": "Min",
"Max": "Max",
"Keskmine": "Average",
"Vahe": "Spread",
"Eksperthinnang:": "Expert assessment:",
"REGISTRIS KONTROLLITUD": "VERIFIED IN REGISTRY",
"HEAS SEISUKORRAS": "IN GOOD CONDITION",
"HOIATUS: TEST TEHTUD PAIGAL, SÕITMATA": "WARNING: TEST DONE STATIONARY, NO DRIVING",
"Elementide ja temperatuuride näitajad selles protokollis puuduvad.": "No cell or temperature data are included in this report.",
"Ekspresstest kohapeal": "On-site express test",
"Telli dünaamiline koormustest": "Book dynamic load test",
"Dynamic load test": "Dynamic load test",
"Kiire kontroll kohapeal BMS-i andmete põhjal — hea esmane hinnang.": "Quick on-site check from BMS data — a good first estimate.",
"Helista +372 5551 6666": "Call +372 5551 6666"
},
"ru": {
"EVLAB | Elektriautode veojõuakude sõltumatu audit kohalesõiduga": "EVLAB | Независимый аудит тяговых батарей электромобилей с выездом",
"EVLAB — elektriautode aku diagnostika ja SoH sertifikaat, Tallinn ja Harjumaa": "EVLAB — диагностика тяговых батарей и сертификат SoH, Таллин и Харьюмаа",
"Kontrolli kasutatud elektriauto või hübriidi akut enne ostu. Täpne SoH raport ja QR-kinnitusega PDF-sertifikaat kohapeal.": "Проверьте тяговую батарею подержанного электромобиля или гибрида перед покупкой. Точный отчёт SoH и PDF-сертификат с QR-подтверждением на месте.",
"Sõltumatu EV akudiagnostika kohalesõiduga | Tallinn & Harjumaa": "Независимая диагностика батарей EV с выездом | Таллин и Харьюмаа",
"Sõltumatu EV akudiagnostika kohalesõiduga | Tallinn &amp; Harjumaa": "Независимая диагностика батарей EV с выездом | Таллин и Харьюмаа",
"Sõltumatu elektriautode kõrgepingeaku diagnostika ja ostueelne audit kohalesõiduga Tallinnas ja Harjumaal. Aku hinnang normiviidete UN GTR No. 22 / Euro 7 kontekstis.": "Независимая диагностика высоковольтной батареи и предпокупочный аудит с выездом в Таллине и Харьюмаа. Оценка батареи в контексте ориентиров UN GTR No. 22 / Euro 7.",
"Sõltumatu elektriautode kõrgepingeaku diagnostika ja ostueelne audit kohalesõiduga Tallinnas ja Harjumaal. SoH sertifikaat kohapeal ligikaudu 15 minutiga.": "Независимая диагностика высоковольтной батареи и предпокупочный аудит с выездом в Таллине и Харьюмаа. Сертификат SoH на месте примерно за 15 минут.",
"Elektriautode veojõuakude": "тяговых батарей электромобилей",
"sõltumatu audit": "независимый аудит",
"kohalesõiduga": "с выездом",
"EVLAB": "EVLAB",
"BATTERY HEALTH": "BATTERY HEALTH",
"EVLAB — Battery Health": "EVLAB — Battery Health",
"GVKFORGE OÜ": "GVKFORGE OÜ",
"EV": "EV",
"LAB": "LAB",
"Mobiilne EV akudiagnostika": "Мобильная диагностика батарей EV",
"Teenused": "Услуги",
"Hinnad": "Цены",
"Sertifikaadi kontroll": "Проверка сертификата",
"Eelised": "Преимущества",
"Kontakt": "Контакты",
"Telli diagnostika": "Заказать диагностику",
"Telli aku diagnostika": "Заказать диагностику батареи",
"Normiviide: UN GTR No. 22 / Euro 7": "Ориентир: UN GTR No. 22 / Euro 7",
"Normiviide": "Ориентир",
"Normiviide (orientiir)": "Ориентир (справочно)",
"UN GTR 22 (viide)": "UN GTR 22 (ориентир)",
"UN GTR No. 22 / Euro 7 tehniline võrdlusorientiir": "Технический ориентир UN GTR No. 22 / Euro 7",
"Täielik kõrgepingeaku telemeetria:": "Полная телеметрия высоковольтной батареи:",
"SoH jääkmahtuvus": "SoH остаточная ёмкость",
", elementide tasakaal koormuse all, dünaamiline": ", баланс элементов под нагрузкой, динамика",
"SAG-test täisgaasil": "Тест SAG при полной нагрузке",
"ning digitaalne PDF-akt": "и цифровой PDF-акт",
"Auto24 kuulutusele ja liisingule": "для объявлений Auto24 и лизинга",
"Täpne riistvara": "Точное оборудование",
"Iga elemendi pinge": "Напряжение каждого элемента",
"Otsene BMS telemeetria": "Прямая телеметрия BMS",
"Kiirus": "Скорость",
"Raport ligikaudu 15 min": "Отчёт примерно за 15 минут",
"PDF kohe e-mailile ja QR": "PDF сразу на e-mail и QR",
"Sõltumatus": "Независимость",
"Erapooletu hinnang": "Беспристрастная оценка",
"Ei tegele automüügiga": "Мы не занимаемся продажей автомобилей",
"Sertifikaatide register": "Реестр сертификатов",
"Sertifikaadi digitaalne verifitseerimine": "Цифровая проверка сертификата",
"Skanneeri PDF-dokumendi turvaline QR-kood — see avab sertifikaadi kohe. Numbri saab sisestada ka käsitsi.": "Отсканируйте защищённый QR-код на PDF — он сразу откроет сертификат. Номер можно ввести и вручную.",
"Kontrolli sertifikaati": "Проверить сертификат",
"Sertifikaat": "Сертификат",
"Sertifikaadi number või QR-kood": "Номер сертификата или QR-код",
"Läbipaistev diagnostika ilma varjatud tasudeta": "Прозрачная диагностика без скрытых платежей",
"Tuleme kokkulepitud ajaks kohale auto asukohta Tallinnas ja Harjumaal. Tulemused ja raport väljastatakse kohapeal.": "Приезжаем к автомобилю в Таллине и Харьюмаа в согласованное время. Результаты и отчёт выдаём на месте.",
"Ajakulu: 10–15 minutit kohapeal": "Время: 10–15 минут на месте",
"Elementide pingevahe ΔV (norm ≤ 15 mV, lubatud ≤ 30 mV)": "Разброс напряжения элементов ΔV (норма ≤ 15 мВ, допустимо ≤ 30 мВ)",
"Aku tervis (SoH %) ja allesolev mahtuvus (kWh)": "Состояние батареи (SoH %) и остаточная ёмкость (кВт·ч)",
"Isolatsiooni näit (kui auto BMS edastab)": "Показания изоляции (если BMS автомобиля их передаёт)",
"Veakoodide (DTC) lugemine; kustutamine ainult omaniku nõusolekul": "Считывание кодов ошибок (DTC); удаление только с согласия владельца",
"Digitaalne PDF protokoll QR-koodiga": "Цифровой PDF-протокол с QR-кодом",
"Vali ekspresstest": "Выбрать экспресс-тест",
"Ostja lemmik / Soovitatud": "Выбор клиентов",
"Laiem sõidutest kiirendusel ja rekuperatsioonil (kuni −200 A) koos koormusanalüüsiga.": "Расширенная поездка с разгоном и рекуперацией (до −200 А) и анализом нагрузки.",
"Kõik ekspresstesti parameetrid hinnas": "Все параметры экспресс-теста входят в цену",
"Sõidutest täiskoormusel (kuni −200 A)": "Тест на дороге под полной нагрузкой (до −200 А)",
"Pingelangu (SAG) analüüs ja nõrkade elementide tuvastus": "Анализ просадки напряжения (SAG) и поиск слабых элементов",
"Elementide sisetakistuse (mΩ) ja temperatuuride jaotus": "Внутреннее сопротивление элементов (мОм) и распределение температур",
"Hinnanguline sõiduulatus: talv (−10 °C) vs suvi (+20 °C)": "Оценка запаса хода: зима (−10 °C) и лето (+20 °C)",
"* Kohalesõit Tallinna piires sisaldub hinnas. Harjumaal väljaspool Tallinna linna piiri lisandub kokkuleppel kütusetasu (0,50 € / km).": "* Выезд в пределах Таллина включён в цену. За пределами городской черты Таллина в Харьюмаа по договорённости добавляется плата за топливо (0,50 € / км).",
"Miks armatuurlaua näidikust (SoH) ei piisa?": "Почему показаний SoH на приборной панели недостаточно?",
"Müüjad saavad akukalibratsiooni ajutiselt nullida, kuid füüsilist koormustakistust ei saa peita.": "Продавцы могут временно сбросить калибровку батареи, но физическое ограничение под нагрузкой скрыть нельзя.",
"Varjatud defektsed moodulid": "Скрытые дефектные модули",
"Illustreeriv näide (mitte konkreetse auto mõõtetulemus): seisvas autos võib näidik rääkida SoH 91%, kuid täisgaasil või talvel võib üks element langeda kiiresti.": "Иллюстративный пример (не результат измерения конкретного автомобиля): на стоящем автомобиле индикатор может показывать SoH 91%, но при полном газе или зимой один элемент может быстро просесть.",
"Pingelang koormusel (SAG): ΔV analüüs": "Просадка напряжения под нагрузкой (SAG): анализ ΔV",
"Osturiski maandamine": "Снижение риска покупки",
"Ligikaudne turuhinnang: elektriauto aku vahetus või suur remont esinduses maksab tavaliselt": "Ориентир по рынку: замена или серьёзный ремонт тяговой батареи у дилера обычно стоит",
"(suuruspõhine mudelpõhine vahemik; mitte pakkumine ega hinnagarantii). 135-eurone audit hoiab ära katastroofilise ostuvea või annab tugeva aluse hinnalanguseks.": "(ориентировочный диапазон по модели; не предложение и не гарантия цены). Аудит за 135 € помогает избежать катастрофической ошибки при покупке или даёт весомое основание для снижения цены.",
"Sõltumatu ostueelne hinnang": "Независимая предпокупочная оценка",
"Kiirem ja kindlam müük Auto24-s": "Быстрее и увереннее продать на Auto24",
"Müüjana saad dokumenteeritud hinnangu aku seisundile normiviite (UN GTR 22 / Euro 7) kontekstis; see ei asenda tootja omologatsiooni ega garantiid. Ostjale tähendab see läbipaistvust.": "Как продавец вы получаете документированную оценку состояния батареи в контексте ориентира (UN GTR 22 / Euro 7); это не заменяет одобрение типа или гарантию производителя. Для покупателя это означает прозрачность.",
"Otselink ja QR-kood kuulutuse juurde": "Прямая ссылка и QR-код для объявления",
"Tuleme kohale Tallinnas ja Harjumaal": "Приедем к вам в Таллине и Харьюмаа",
"Valitud teenus": "Выбранная услуга",
"Sinu nimi": "Ваше имя",
"Telefoninumber": "Номер телефона",
"Registreerimismärk": "Гос. номер",
"Auto mark / mudel": "Марка / модель автомобиля",
"Asukoht / Linnaosa": "Местонахождение / район",
"Kes juhib proovisõidul?": "Кто управляет во время тест-драйва?",
"Omanik / plats": "Владелец / площадка",
"EVLAB spetsialist": "Специалист EVLAB",
"Nõustun": "Я согласен с ",
"teenuse osutamise tingimustega": "условиями оказания услуг",
"ja": " и ",
"ohutusreeglitega": "правилами безопасности",
"ning olen tutvunud GVKFORGE OÜ": "и ознакомлен с политикой GVKFORGE OÜ",
"privaatsuspoliitikaga": "политикой конфиденциальности",
"Kinnita ja saada päring": "Подтвердить и отправить заявку",
"Vormi saatmisega nõustute oma andmete töötlemisega teenuse osutamise eesmärgil vastavalt GDPR nõuetele.": "Отправляя форму, вы соглашаетесь на обработку ваших данных для оказания услуги в соответствии с GDPR.",
"Mõisted ja piirangud": "Термины и ограничения",
"Facebook": "Facebook",
"Telegram": "Telegram",
"Instagram — tuleb varsti": "Instagram — скоро",
"ΔV (pingevahe)": "ΔV (разброс напряжений)",
"Kõrgeima ja madalaima elemendi pingevahe pakis. Norm ≤ 15 mV, lubatud ≤ 30 mV; suurem vahe viitab elementide tasakaalustamatusele või nõrgale elemendile.": "Разница между самым высоким и самым низким элементом в пакете. Норма ≤ 15 мВ, допустимо ≤ 30 мВ; больший разброс указывает на дисбаланс элементов или слабый элемент.",
"SAG (pingelang koormusel)": "SAG (просадка под нагрузкой)",
"Pingelang gaasi all ja rekuperatsioonil. Näitab elemente, mis puhkeolekus näevad välja normaalsed, kuid koormuse all vajuvad teistest kiiremini.": "Провал напряжения при разгоне и рекуперации. Помогает найти «уставшие» элементы, которые в покое выглядят нормально, а под нагрузкой проседают быстрее остальных.",
"BMS": "BMS",
"Aku juhtsüsteem: elektroonika, mis jälgib iga elemendi pinget, temperatuuri ja voolu. Telemeetria loetakse sealt; protokollis on näidatud see, mida auto BMS edastab.": "Система управления батареей: электроника, которая следит за напряжением, температурой и током каждого элемента. Телеметрия считывается отсюда; в протоколе показано то, что передаёт BMS автомобиля.",
"Sisetakistus (mΩ)": "Внутреннее сопротивление (мОм)",
"Elemendi takistus voolule. Kasvab vananedes ja kuumenedes; kõrge või elementide vahel erinev takistus viitab kulumisele või ülekuumenemisele.": "Сопротивление элемента протеканию тока. Растёт с возрастом и перегревом; высокое или заметно различающееся между элементами сопротивление говорит об износе или перегреве.",
"UN GTR No. 22 / Euro 7": "UN GTR No. 22 / Euro 7",
"UN GTR No. 22 on ÜRO tehniline määrus elektriauto tõmbeaku vastupidavuse kohta; sealt pärineb 80 % jääkmahtuvuse võrdlustase. Euro 7 on EL-i määrus sõidukite heite- ja tehnonõuete kohta, mis hõlmab ka tõmbeaku vastupidavust. EVLAB kasutab neid tehnilise võrdlusorientiirina, mitte ametliku tüübikinnitusena: protokoll ei ole tootja homologatsioon.": "UN GTR No. 22 — техническое правило ООН о долговечности тяговых батарей электромобилей в эксплуатации; оно задаёт около 80 % остаточной ёмкости как ориентир. Euro 7 — регламент ЕС о выбросах и требованиях к автомобилям, который также охватывает долговечность тяговой батареи. EVLAB использует оба документа как технический ориентир, а не как официальное одобрение типа: протокол не является одобрением типа производителя.",
"SOH": "SOH",
"Hinnang põhineb aku juhtimissüsteemi (BMS) andmetel. Diagnostikaskanner ei taga SOH-i ega aku füüsilist seisundit.": "Оценка основана на данных системы управления батареей (BMS). Диагностический сканер не гарантирует SOH и физическое состояние батареи.",
"Pinged": "Напряжения",
"Paki kogupinget võrreldakse kõigi elementide pingete summaga. Väike erinevus on normaalne; suurem erinevus märgitakse protokollis.": "Общее напряжение пакета сверяется с суммой напряжений всех ячеек. Небольшое расхождение — норма; заметная разница фиксируется в протоколе.",
"Andmed": "Данные",
"Energia ja sõidumaa võivad aruandes puududa. Nominaalne energia võetakse mudeli andmetest.": "Энергия и пробег могут отсутствовать в отчёте. Номинальная энергия берётся из данных модели.",
"Veakoodid": "Коды ошибок",
"Veakoodid loetakse enne ja pärast kustutamist; ajalooliste veakoodide kustutamine tehakse ainult sõiduki omaniku (tellija) nõusolekul ja märgitakse protokollis.": "Коды ошибок считываются до и после очистки; удаление исторических кодов выполняется только с согласия владельца (заказчика) автомобиля и отмечается в протоколе.",
"UN GTR No. 22 ja Euro 7 piirväärtusi kasutatakse tehnilise võrdlusorientiirina; protokoll ei ole tootja homologatsioon ega ametlik tüübikinnitus.": "Предельные значения UN GTR No. 22 и Euro 7 используются как технический ориентир; протокол не является одобрением типа производителя и не официальным сертификатом типа.",
"Täielik protokoll ja ohutusreeglid:": "Полный протокол и правила безопасности:",
"ohutus": "безопасность",
"Mobiilne labor kohapeal": "Мобильная лаборатория на месте",
"Kas olete valmis oma auto akut kontrollima juba täna?": "Готовы проверить свой автомобиль уже сегодня?",
"Fikseerige aku tegelik seisukord enne ostu või müüki.": "Зафиксируйте реальное состояние батареи до покупки или продажи.",
"Mobiilne diagnostika Tallinnas ja Harjumaal. Teenindame nii eraisikuid kui ka autoparke ja automüügiplatse.": "Мобильная диагностика в Таллине и Харьюмаа. Обслуживаем частных владельцев, автопарки и автосалоны.",
"Telli tehnik": "Заказать мастера",
"Broneerimine telefoni teel": "Запись по телефону",
"Päringud": "Заявки",
"Tegevuspiirkond": "Зона обслуживания",
"Tallinn, Eesti": "Таллин, Эстония",
"Reg. nr 17623024": "Рег. код 17623024",
"Äriregistri kood": "Код в торговом реестре",
"© 2026 EVLAB": "© 2026 EVLAB",
"Privaatsuspoliitika": "Политика конфиденциальности",
"Tingimused": "Условия",
"Ohutus": "Безопасность",
"Google arvustused": "Отзывы Google",
"Küpsiste seaded": "Настройки cookie",
"Kasutame Google Analyticsi küpsiseid, et mõista, kuidas veebilehte kasutatakse ja seda parandada. Analüütika lülitub sisse ainult sinu nõusolekul.": "Мы используем cookie Google Analytics, чтобы понимать, как используется сайт, и улучшать его. Аналитика включается только с вашего согласия.",
"Nõustun ja": "Я согласен",
"Kõik kontrollid selle sõiduki kohta": "Все проверки по этому автомобилю",
"Selle sõiduki kõik sertifikaadid, uuemad ees.": "Все сертификаты этого автомобиля, сначала новые.",
"Dünaamiline koormustest": "Динамический нагрузочный тест",
"Dünaamiline koormustest (135 €)": "Динамический нагрузочный тест (135 €)",
"DÜNAAMILINE KOORMUSTEST": "ДИНАМИЧЕСКИЙ НАГРУЗОЧНЫЙ ТЕСТ",
"DÜNAAMILINE": "ДИНАМИЧЕСКИЙ",
"MÄÄRAMATA": "НЕ УКАЗАН",
"REGISTRIS KONTROLLITUD · HOIATUS: TEST TEHTUD PAIGAL, SÕITMATA": "ПРОВЕРЕНО В РЕЕСТРЕ · ВНИМАНИЕ: ТЕСТ НА МЕСТЕ, БЕЗ ПОЕЗДКИ",
"📄 Laadi alla PDF-sertifikaat": "📄 Скачать PDF-сертификат",
"PDF-faili selle sertifikaadi juures veel ei ole.": "PDF-файла для этого сертификата пока нет.",
"📅 Broneeri kontroll": "📅 Записаться на проверку",
"🔋 Mis on SoH?": "🔋 Что такое SoH?",
"Kas jäid konsultatsiooni või EVLAB teenusega rahule? Sinu 5★ tagasiside aitab meid väga!": "Вы довольны консультацией или услугой EVLAB? Ваш отзыв на 5★ нам очень поможет!",
"Jäta tagasiside": "Оставить отзыв",
"Analüüsin...": "Анализирую...",
"Olete hiljuti päringu saatnud. Võtame teiega peagi ühendust!": "Вы недавно отправили заявку. Мы скоро свяжемся с вами!",
"Oled hiljuti palju päringuid saatnud. Proovi hiljem või helista +372 5551 6666.": "Вы недавно отправили много заявок. Попробуйте позже или позвоните +372 5551 6666.",
"Palun kontrolli andmeid: nimi, telefon või e-post, registreerimismärk ja kinnitused.": "Пожалуйста, проверьте данные: имя, телефон или e-mail, гос. номер и подтверждения.",
"Päringut ei õnnestunud saata. Palun proovi uuesti või helista +372 5551 6666.": "Не удалось отправить заявку. Попробуйте ещё раз или позвоните +372 5551 6666.",
"✓ Tellimus ja nõusolek kinnitatud": "✓ Заказ и согласие подтверждены",
"✓ Päring saadetud! Võtame peagi ühendust.": "✓ Заявка отправлена! Мы скоро свяжемся с вами.",
"Päring on juba saadetud — võtame peagi ühendust!": "Заявка уже отправлена — мы скоро свяжемся с вами!",
"· läbisõit": "· пробег",
"nt. Marko Tamm": "напр. Иван Петров",
"nt. +372 5123 4567": "напр. +372 5123 4567",
"nt. 123ABC": "напр. 123ABC",
"nt. Tesla 3": "напр. Tesla 3",
"nt. Mustamäe": "напр. Mustamäe",
"Olete": "Вы",
"Tallinn & Harjumaa": "Таллин и Харьюмаа",
"Mobiilne labor": "Мобильная лаборатория",
"Sõltumatu audit": "Независимый аудит",
"Kõik ekspresstesti parameetrid": "Все параметры экспресс-теста",
"Kui suhtlus minuga ja meie teenus meeldis, oleme väga tänulikud hinnangu ja paari sõna eest Google’is või Trustpilotis!": "Если общение со мной и наша услуга вам понравились, будем очень благодарны за оценку и пару слов в Google или Trustpilot!",
", sõltuvalt mudelist ja aku seisundist. 135-eurone audit aitab riske enne ostu trezvelt hinnata ja annab argumente hinnaläbirääkimiseks.": ", в зависимости от модели и состояния батареи. Аудит за 135 € помогает трезво оценить риски до покупки и аргументировать торг.",
"Illustreeriv näide, mitte konkreetse auto mõõtetulemus: seisval autol võib näidik rääkida SoH 91%, kuid koormuse all võib üks element langeda 3,2 V peale ja auto läheb kaitserežiimi (Turtle Mode). Koormustest ja ΔV analüüs aitavad selle elemendi leida.": "Иллюстративный пример, а не результат измерения конкретного автомобиля: на стоящей машине индикатор может показывать SoH 91%, но под нагрузкой один элемент способен просесть до 3,2 В, и автомобиль уйдёт в защитный режим (Turtle Mode). Тест под нагрузкой и анализ ΔV находят такой элемент.",
"Dokumenteeritud hinnang aku seisundile UN GTR 22 / Euro 7 orientiiri järgi annab müüjale ja ostjale ühise faktilise aluse. See ei asenda tootja omologatsiooni ega garantiid, kuid aitab kuulutust kiiremini müüa ja hinnast ausalt rääkida.": "Документированная оценка состояния батареи по ориентиру UN GTR 22 / Euro 7 даёт продавцу и покупателю общую фактическую основу. Это не заменяет одобрение типа производителя или гарантию, но помогает быстрее продать объявление и честно обсуждать цену.",
"NÄIDIS / DEMO": "ОБРАЗЕЦ / ДЕМО",
"📄 Ava PDF-näidis": "📄 Открыть PDF-пример",
"Testi kuupäev:": "Дата теста:",
"Sõiduk": "Автомобиль",
"Reg. märk": "Гос. номер",
"Läbisõit": "Пробег",
"Aku tervis (SoH)": "Состояние батареи (SoH)",
"+3.2% üle turu keskmise": "+3,2% выше среднего по рынку",
"+5.1% üle turu keskmise": "+5,1% выше среднего по рынку",
"+3.8% üle turu keskmise": "+3,8% выше среднего по рынку",
"Nõrgim: #92 · 3,726 V": "Слабейший: #92 · 3,726 V",
"Nõrgim: ": "Слабейший: ",
"KRÜPTOGRAAFILINE DIGIALLKIRI (HMAC-SHA256):": "КРИПТОГРАФИЧЕСКАЯ ЭЛЕКТРОННАЯ ПОДПИСЬ (HMAC-SHA256):",
"DEMO · Kõik näitajad on demonstratiivsed, need ei ole kellegi sõiduki mõõtetulemus. Aku tervis (SoH 93,0 %) on UN GTR 22 orientiirist (80 %) kõrgemal. Elementide pingevahe 24 mV on lubatud piires (≤ 30 mV), nõrgim element #92. Temperatuuride vahemik 3,1–4,7 °C, veakoode ei tuvastatud.": "DEMO · Все показатели условны и не являются результатом измерения чьего-либо автомобиля. Состояние батареи (SoH 93,0 %) выше ориентира UN GTR 22 (80 %). Разброс напряжения элементов 24 мВ в пределах допустимого (≤ 30 мВ), слабейший элемент #92. Диапазон температур 3,1–4,7 °C, коды ошибок не обнаружены.",
"EESKUJULIK SEISUKORD: Aku üldine mahtuvus (SoH 93.8%) ja elementide tasakaal koormusel (ΔV 24.0 mV) on ideaalses seisukorras. Veakoode ega isolatsioonirikked ei tuvastatud. Sõiduk on tehniliselt heaks kiidetud ostutehinguks.": "ОТЛИЧНОЕ СОСТОЯНИЕ: общая ёмкость батареи (SoH 93,8 %) и баланс элементов под нагрузкой (ΔV 24,0 мВ) в идеальном состоянии. Коды ошибок и нарушения изоляции не обнаружены. Автомобиль технически одобрен для покупки.",
"EESKUJULIK SEISUKORD: Aku üldine mahtuvus ja elementide tasakaal koormusel vastavad tootja normidele.": "ОТЛИЧНОЕ СОСТОЯНИЕ: общая ёмкость батареи и баланс элементов под нагрузкой соответствуют нормам производителя.",
"Saadan...": "Отправляю...",
"Palun sisesta otsingusse sertifikaadi number või skaneeri QR-kood.": "Пожалуйста, введите номер сертификата или отсканируйте QR-код.",
"Palun sisesta sertifikaadi number kujul EV-AAAAKKPP-HHMMSS.": "Пожалуйста, введите номер сертификата в формате EV-AAAAKKPP-HHMMSS.",
"Sertifikaati ei leitud": "Сертификат не найден",
"⚠️ AUTENTIMINE EBAÕNNESTUS": "⚠️ ПРОВЕРКА ПОДЛИННОСТИ НЕ ПРОЙДЕНА",
"Sertifikaadi digiallkiri ei kattu või QR-koodi andmeid on muudetud. Antud telemeetriat ei saa lugeda usaldusväärseks.": "Цифровая подпись сертификата не совпадает или данные QR-кода изменены. Эту телеметрию нельзя считать достоверной.",
"Päringule {q} ei leitud EVLAB sertifikaatide registrist vastet. Kontrolli sertifikaadi numbrit või võta meiega ühendust.": "По запросу {q} в реестре сертификатов EVLAB совпадений не найдено. Проверьте номер сертификата или свяжитесь с нами.",
"TESTANDMED": "ТЕСТОВЫЕ ДАННЫЕ",
"Sertifikaat:": "Сертификат:",
"VIN-kood": "VIN",
"Elementide ΔV": "Разброс ΔV по элементам",
"Mahtuvus": "Ёмкость",
"Pakk": "Тяговый пакет",
"Paki pinge": "Напряжение пакета",
"Temperatuur": "Температура",
"Min": "Мин.",
"Max": "Макс.",
"Keskmine": "Среднее",
"Vahe": "Разброс",
"Eksperthinnang:": "Экспертная оценка:",
"REGISTRIS KONTROLLITUD": "ПРОВЕРЕНО В РЕЕСТРЕ",
"HEAS SEISUKORRAS": "В ХОРОШЕМ СОСТОЯНИИ",
"HOIATUS: TEST TEHTUD PAIGAL, SÕITMATA": "ВНИМАНИЕ: ТЕСТ ПРОВЕДЁН НА МЕСТЕ, БЕЗ ДВИЖЕНИЯ",
"Elementide ja temperatuuride näitajad selles protokollis puuduvad.": "В этом протоколе нет данных по элементам и температуре.",
"Ekspresstest kohapeal": "Экспресс-тест на месте",
"Telli dünaamiline koormustest": "Заказать динамический тест",
"Kiire kontroll kohapeal BMS-i andmete põhjal — hea esmane hinnang.": "Быстрая проверка на месте по данным BMS — хороший первичный ориентир.",
"Helista +372 5551 6666": "Позвоните: +372 5551 6666"
}
};
  var META = {
"et": {
"title": "EVLAB | Elektriautode veojõuakude sõltumatu audit kohalesõiduga",
"desc": "Sõltumatu elektriautode kõrgepingeaku diagnostika ja ostueelne audit kohalesõiduga Tallinnas ja Harjumaal. Aku hinnang normiviidete UN GTR No. 22 / Euro 7 kontekstis kohapeal ligikaudu 15 minutiga.",
"og": "Sõltumatu EV akudiagnostika kohalesõiduga | Tallinn & Harjumaa",
"ogdesc": "Kontrolli kasutatud elektriauto või hübriidi akut enne ostu. Täpne SoH raport ja QR-kinnitusega PDF-sertifikaat kohapeal."
},
"en": {
"title": "EVLAB | Independent EV battery audit on site",
"desc": "Independent high-voltage battery diagnostics and pre-purchase audit on site in Tallinn and Harju County. Battery assessment in the context of UN GTR No. 22 / Euro 7 reference limits, on site in about 15 minutes.",
"og": "Independent EV battery diagnostics on site | Tallinn & Harju County",
"ogdesc": "Check the battery of a used electric or hybrid car before you buy. An accurate SoH report and a PDF certificate with QR verification on site."
},
"ru": {
"title": "EVLAB | Независимый аудит тяговых батарей электромобилей с выездом",
"desc": "Независимая диагностика высоковольтной батареи и предпокупочный аудит с выездом в Таллине и Харьюмаа. Оценка батареи в контексте ориентиров UN GTR No. 22 / Euro 7, на месте примерно за 15 минут.",
"og": "Независимая диагностика батарей EV с выездом | Таллин и Харьюмаа",
"ogdesc": "Проверьте тяговую батарею подержанного электромобиля или гибрида перед покупкой. Точный отчёт SoH и PDF-сертификат с QR-подтверждением на месте."
}
};
  var SKIP = 'script,style,noscript,template,[class*="evd"],#evl-consent';
  var ATTRS = ['placeholder', 'alt', 'aria-label', 'title'];
  var saved = null;
  try { saved = localStorage.getItem(STORE); } catch (e) {}
  // язык по умолчанию — эстонский. Приоритет: ?lang=et|ru|en в адресе, затем сохранённый выбор (localStorage), иначе et.
  // Язык браузера не используется: краулеры и новые посетители видят эстонскую версию.
  function initialLang() {
    var q = null;
    try { q = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase(); } catch (e) {}
    if (LANGS.indexOf(q) >= 0) return q;
    return LANGS.indexOf(saved) >= 0 ? saved : 'et';
  }
  var cur = initialLang();
  var origText = new WeakMap(), lastText = new WeakMap(), origAttr = new WeakMap();

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  // строки с числами и переменными (словарь по ним не сработает): шаблоны по эстонскому тексту
  function plural(n, f) { var a = Math.abs(+n) % 10, b = Math.abs(+n) % 100; return (a === 1 && b !== 11) ? f[0] : ((a >= 2 && a <= 4 && (b < 12 || b > 14)) ? f[1] : f[2]); }
  var DEV_STATUS = { HEA: ['GOOD', 'ХОРОШО'], KESKMINE: ['AVERAGE', 'СРЕДНЕ'], HALB: ['POOR', 'ПЛОХО'] };
  var PAT = [
    { re: /^(\d+) andurit$/, en: function (m) { return m[1] + ' sensors'; },
      ru: function (m) { return m[1] + ' ' + plural(m[1], ['датчик', 'датчика', 'датчиков']); } },
    { re: /^Temperatuurid · (\d+) andurit$/, en: function (m) { return 'Temperatures · ' + m[1] + ' sensors'; },
      ru: function (m) { return 'Температуры · ' + m[1] + ' ' + plural(m[1], ['датчик', 'датчика', 'датчиков']); } },
    { re: /^Elemendid 1–(\d+) · pinge$/, en: function (m) { return 'Cells 1–' + m[1] + ' · voltage'; },
      ru: function (m) { return 'Элементы 1–' + m[1] + ' · напряжение'; } },
    { re: /^Keskmine ([\d.,]+) V · vahe max − min (\d+) mV$/,
      en: function (m) { return 'Average ' + m[1].replace(',', '.') + ' V · max − min spread ' + m[2] + ' mV'; },
      ru: function (m) { return 'Среднее ' + m[1].replace('.', ',') + ' В · разброс max − min ' + m[2] + ' мВ'; } },
    { re: /^Nõrgim: (#\d+) · ([\d.,]+) V$/,
      en: function (m) { return 'Weakest: ' + m[1] + ' · ' + m[2].replace(',', '.') + ' V'; },
      ru: function (m) { return 'Слабейший: ' + m[1] + ' · ' + m[2].replace('.', ',') + ' В'; } },
    { re: /^SOH × ([\d.,]+) kWh nominaal$/, en: function (m) { return 'SOH × ' + m[1] + ' kWh nominal'; },
      ru: function (m) { return 'SOH × ' + m[1] + ' кВт·ч номинальная'; } },
    { re: /^(\d[\d\s]*) km$/, en: function (m) { return m[1] + ' km'; },
      ru: function (m) { return m[1] + ' км'; } },
    { re: /^Battery Score (\d+) \/ 100 · (\w+)$/,
      en: function (m) { return 'Battery Score ' + m[1] + ' / 100 · ' + ((DEV_STATUS[m[2]] || [m[2]])[0]); },
      ru: function (m) { return 'Оценка батареи ' + m[1] + ' / 100 · ' + ((DEV_STATUS[m[2]] || [0, m[2]])[1]); } },
    { re: /^([\d.,]+) mV$/, en: function (m) { return m[1] + ' mV'; }, ru: function (m) { return m[1].replace('.', ',') + ' мВ'; } },
    { re: /^([\d.,]+) kWh$/, en: function (m) { return m[1] + ' kWh'; }, ru: function (m) { return m[1].replace('.', ',') + ' кВт·ч'; } },
    { re: /^([\d.,]+) V$/, en: function (m) { return m[1] + ' V'; }, ru: function (m) { return m[1].replace('.', ',') + ' В'; } },
    { re: /^(\d+) = ([\d.,]+) V$/, en: function (m) { return m[1] + ' = ' + m[2].replace(',', '.') + ' V'; }, ru: function (m) { return m[1] + ' = ' + m[2].replace('.', ',') + ' В'; } },
    { re: /^Sertifikaat Kinnitatud · ✓ (.+)$/, en: function (m) { return 'Certificate verified · ✓ ' + m[1]; },
      ru: function (m) { return 'Сертификат подтверждён · ✓ ' + m[1]; } }
  ];
  function translate(src, lang) {
    if (lang === 'et') return src;
    var m = src.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = norm(m[2]);
    var d = DICT[lang] || {};
    var t = d[core];
    if (t === undefined) {                                      // сначала словарь, затем шаблоны с числами
      for (var i = 0; i < PAT.length && t === undefined; i++) {
        var mm = PAT[i].re.exec(core);
        if (mm && PAT[i][lang]) t = PAT[i][lang](mm);
      }
    }
    return t === undefined ? src : m[1] + t + m[3];           // нет перевода — остаётся эстонский
  }
  function skipped(node) { var el = node.nodeType === 1 ? node : node.parentElement; return !el || !!el.closest(SKIP); }

  function setText(node, lang) {
    if (skipped(node)) return;
    if (!origText.has(node) || node.nodeValue !== lastText.get(node)) origText.set(node, node.nodeValue);
    var out = translate(origText.get(node), lang);
    if (node.nodeValue !== out) node.nodeValue = out;
    lastText.set(node, out);
  }
  function setAttr(el, name, lang) {
    var cur = el.getAttribute(name);
    if (cur === null || skipped(el)) return;
    var st = origAttr.get(el) || {};
    origAttr.set(el, st);
    if (!st[name] || st[name].last !== cur) st[name] = { orig: cur, last: cur };
    var out = translate(st[name].orig, lang);
    if (out !== cur) el.setAttribute(name, out);
    st[name].last = out;
  }
  function walk(root, lang) {
    if (root.nodeType === 3) { setText(root, lang); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    var tw = document.createTreeWalker(root.nodeType === 9 ? root.body : root, NodeFilter.SHOW_TEXT);
    var list = [], n;
    while ((n = tw.nextNode())) list.push(n);
    list.forEach(function (x) { setText(x, lang); });
    var els = (root.nodeType === 1 ? [root] : []).concat(Array.prototype.slice.call(root.querySelectorAll('[placeholder],[alt],[aria-label],[title]')));
    els.forEach(function (el) { ATTRS.forEach(function (a) { if (el.hasAttribute(a)) setAttr(el, a, lang); }); });
  }
  function setMeta(sel, val) { var el = document.querySelector(sel); if (el && val) el.setAttribute('content', val); }
  function applyMeta(lang) {
    var m = META[lang] || META.et;
    document.title = m.title;
    setMeta('meta[name="description"]', m.desc);
    setMeta('meta[property="og:title"]', m.og);
    setMeta('meta[property="og:description"]', m.ogdesc);
    setMeta('meta[name="twitter:title"]', m.og);
    setMeta('meta[name="twitter:description"]', m.ogdesc);
  }
  // заголовок героя: RU — отдельная формулировка (порядок слов иной, чем в ET); ET/EN — переводятся по узлам
  var H1_RU = 'Независимый <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400" style="white-space:nowrap">аудит</span><br class="m-br"> и <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400" style="white-space:nowrap">диагностика</span> тяговых<br class="m-br"> <span style="white-space:nowrap">батарей <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400" style="white-space:nowrap">электромобилей</span></span><br class="m-br"> и <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400" style="white-space:nowrap">гибридов</span><br class="m-br"> с&nbsp;выездом на&nbsp;место';
  var H1_EN = 'Independent HV battery<br class="m-br"> <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400" style="white-space:nowrap">audit</span> and <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400" style="white-space:nowrap">diagnostics</span><br class="m-br"> for <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400" style="white-space:nowrap">EVs</span> and <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400" style="white-space:nowrap">hybrids</span><br class="m-br"> on&nbsp;site';
  function apply(lang) {
    cur = lang;
    document.documentElement.setAttribute('lang', lang);
    var h1 = document.getElementById('heroTitle');
    if (h1) {
      if (h1.getAttribute('data-et-html') === null) h1.setAttribute('data-et-html', h1.innerHTML);
      h1.innerHTML = lang === 'ru' ? H1_RU : (lang === 'en' ? H1_EN : h1.getAttribute('data-et-html'));
    }
    walk(document.body, lang);
    applyMeta(lang);
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      var on = b.getAttribute('data-lang-btn') === lang;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('is-on', on);
    });
    if (window.evdSetLang) window.evdSetLang(lang);            // виджет EVA — на тот же язык
  }

  // перевод строки для JS-сообщений (alert, сообщения формы и сертификата); {имя} — подстановка
  window.evlT = function (src, vars) {
    var t = translate(src, cur);
    if (vars) Object.keys(vars).forEach(function (k) { t = t.split('{' + k + '}').join(vars[k]); });
    return t;
  };
  window.evlabSetLang = function (l) {
    if (LANGS.indexOf(l) < 0 || l === cur) return;
    try { localStorage.setItem(STORE, l); } catch (e) {}
    apply(l);
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang-btn]');
    if (b) window.evlabSetLang(b.getAttribute('data-lang-btn'));
  });

  // динамически добавляемый текст (формы, результаты проверки) — переводится сразу
  var mo = new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      if (m.type === 'characterData') { setText(m.target, cur); return; }
      m.addedNodes.forEach(function (n) { walk(n, cur); });
      if (m.type === 'attributes') { if (ATTRS.indexOf(m.attributeName) >= 0) setAttr(m.target, m.attributeName, cur); }
    });
  });
  function start() {
    apply(cur);
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.addEventListener('load', function () { apply(cur); });  // после загрузки EVA — ещё раз синхронизировать
})();
