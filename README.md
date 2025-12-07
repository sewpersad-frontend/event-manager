# 🎉 Event Manager

Een volledige React-applicatie voor het beheren, aanmaken, bewerken en verwijderen van evenementen.  
Deze applicatie is gebouwd als Winc Academy opdracht en maakt gebruik van **React**, **React Router**, **Chakra UI**, **Context API** en een **JSON-server backend**.

## 🚀 Functionaliteiten

# ✅ **1. Events bekijken**

- Lijstweergave van alle events
- Zoeken op titel
- Filteren op categorie
- Automatische laad- en foutmeldingen

## ✅ **2. Event detailpagina**

- Grote afbeelding
- Omschrijving
- Start- en eindtijd
- Labels van categorieën
- Knoppen voor **Edit**, **Delete** en **Back**

### ✅ **3. Event aanmaken & bewerken**

- Popup formulier (modal)
- Form validation
- Alle velden: titel, beschrijving, image, starttijd, eindtijd, categorieën
- Werkt in 2 modi: **create** en **edit**
- Na opslaan wordt automatisch de datalijst ververst

#### ✅ **4. JSON-server backend**

- Data wordt opgehaald van `http://localhost:3000/events`
- Categories komen van `http://localhost:3000/categories`
- CRUD acties: GET, POST, PATCH, DELETE

##### ✅ **5. Context API**

- Alle data en functies worden vanuit één centraal punt beheerd
- Geen props-drilling
- Logisch georganiseerde dataflow

## 🛠️ Technologieën

**React** - Component-based UI
**React Router** - Navigatie tussen pagina's
**Chakra UI** - Styling, modals, buttons, formulieren
**Context API** - Data en state management
**framer-motion** - Chakra dependency
**JSON-server** - Lokale mock-backend
**Vite** - Snelle development bundler

🧩 Belangrijkste onderdelen
🟦 EventsContext.jsx
Haalt events & categories op
Beheert loading & error states

Functies voor:
addEvent()
updateEvent()
deleteEvent()
loadData()

🟩 EventFormModal.jsx
Modal voor maken en bewerken
1 component met 2 modi:
mode="create"
mode="edit"

🟧 EventsPage.jsx
Volledige lijst van events
Filters
Search
Skeleton loading state

🟥 EventPage.jsx
Detailpagina met edit/delete functionaliteit

📦 Installatie
1️⃣ Project installeren
npm install

2️⃣ Backend starten (JSON-server)
Open een tweede terminal:
npx json-server --watch db.json --port 3000

3️⃣ Frontend starten
npm run dev

Frontend draait op:
http://localhost:5173

Backend draait op:
http://localhost:3000

🧪 Handige testdata
Events staan in:
http://localhost:3000/events

Categorieën:
http://localhost:3000/categories

🧠 Wat ik tijdens dit project heb geleerd
Werken met React Context als state management
Asynchrone data ophalen met fetch, inclusief error handling
Opbouwen van modals met Chakra UI
CRUD functionaliteit bouwen tegen een API
Filteren en zoeken op basis van user input
Component-based thinking & herbruikbare UI bouwen
Integratie van React Router voor een volledige SPA

📄 Licentie
Dit project is ontwikkeld als onderdeel van mijn opleiding bij Winc Academy.

🙌 Auteur
Mohamed Anwar Sewpersad
Frontend Developer in opleiding
React • JavaScript • UI Design • Webshops
