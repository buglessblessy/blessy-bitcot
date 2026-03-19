import { useEffect, useState, useMemo } from "react";
import { fetchContacts } from "../services/api";
import ContactList from "../components/ContactList";
import ContactForm from "../components/ContactForm";
import ContactDetails from "../components/ContactDetails";
import SearchBar from "../components/SearchBar";

const ContactsView = () => {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);
  const [mode, setMode] = useState(null);

  useEffect(() => {
    fetchContacts().then((data) => {
      // "Clean" the data: Convert API 'name' to 'first_name'/'last_name' 
      // so our ID counter and display work correctly.
      const formatted = data.map((c) => ({
        ...c,
        first_name: c.first_name || c.name?.split(" ")[0] || "Unknown",
        last_name: c.last_name || c.name?.split(" ").slice(1).join(" ") || "",
        mobile: c.mobile || c.phone || "",
        country_code: c.country_code || "+91",
        email: c.email || "",
      }));
      setContacts(formatted);
    });
  }, []);

  // Define the search logic
  const filteredContacts = useMemo(() => {
    return contacts.filter((c) =>
      `${c.first_name} ${c.last_name} ${c.mobile} ${c.email}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [contacts, search]);

  const handleSave = (data) => {
    if (mode === "add") {
      // Sequential ID Logic (Generates 3, 4, 5...)
      const maxId = contacts.length > 0 
        ? Math.max(...contacts.map((c) => Number(c.id))) 
        : 0;

      const newContact = { 
        ...data, 
        id: maxId + 1 
      };

      setContacts([...contacts, newContact]);
    } else {
      // Update existing contact
      setContacts(contacts.map((c) => (c.id === data.id ? data : c)));
    }
    setMode(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      setContacts(contacts.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-8 bg-white border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">📇 Contacts</h1>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <SearchBar search={search} setSearch={setSearch} />
            <button 
              onClick={() => {
                setSelectedContact(null);
                setMode("add");
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 active:scale-95"
            >
              + Add
            </button>
          </div>
        </div>

        <div className="p-6">
          <ContactList 
            contacts={filteredContacts} 
            onDelete={handleDelete}
            onEdit={(c) => { setSelectedContact(c); setMode("edit"); }}
            onView={(c) => { setSelectedContact(c); setMode("view"); }}
          />
        </div>
      </div>

      {/* Modal System */}
      {mode && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setMode(null)} 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 text-2xl"
            >
              &times;
            </button>
            
            {mode === "view" && <ContactDetails contact={selectedContact} />}
            
            {(mode === "add" || mode === "edit") && (
              <ContactForm 
                initialData={mode === "edit" ? selectedContact : null} 
                onSubmit={handleSave} 
                onCancel={() => setMode(null)} 
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactsView;