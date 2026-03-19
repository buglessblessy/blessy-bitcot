const ContactItem = ({ contact, onDelete, onEdit, onView }) => {
  // Safe initial extraction
  const initial = contact.first_name ? contact.first_name[0].toUpperCase() : "?";

  return (
    <div className="flex justify-between items-center p-5 mb-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all group">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold shadow-inner">
          {initial}
        </div>
        <div>
          <p className="font-bold text-gray-900 text-lg leading-tight">
            {contact.first_name} {contact.last_name}
          </p>
          <p className="text-sm text-gray-500 font-medium">
            <span className="text-indigo-500 mr-1">{contact.country_code}</span> 
            {contact.mobile}
          </p>
        </div>
      </div>

      <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={() => onView(contact)} title="View" className="p-2 hover:bg-blue-50 rounded-lg text-blue-600 transition">👁️</button>
        <button onClick={() => onEdit(contact)} title="Edit" className="p-2 hover:bg-amber-50 rounded-lg text-amber-600 transition">✏️</button>
        <button onClick={() => onDelete(contact.id)} title="Delete" className="p-2 hover:bg-red-50 rounded-lg text-red-600 transition">🗑️</button>
      </div>
    </div>
  );
};

export default ContactItem;