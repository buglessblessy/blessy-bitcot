const ContactDetails = ({ contact }) => {
  if (!contact) return null;

  // Create the initials for the avatar circle
  const initials = `${contact.first_name?.[0] || ""}${contact.last_name?.[0] || ""}`.toUpperCase() || "?";

  return (
    <div className="text-center animate-in fade-in zoom-in duration-300">
      {/* Profile Avatar */}
      <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-purple-500 text-white rounded-full flex items-center justify-center text-3xl font-black mx-auto mb-4 shadow-lg ring-4 ring-indigo-50">
        {initials}
      </div>

      {/* Full Name */}
      <h2 className="text-2xl font-bold text-gray-900 capitalize">
        {contact.first_name} {contact.last_name}
      </h2>
      <p className="text-indigo-600 font-medium mb-6">{contact.email}</p>
      
      {/* Information Grid */}
      <div className="space-y-4 text-left bg-gray-50 p-5 rounded-2xl border border-gray-100">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Phone Number</span>
          <span className="text-gray-800 font-semibold flex items-center gap-2">
            <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded text-xs">
              {contact.country_code || "+91"}
            </span>
            {contact.mobile}
          </span>
        </div>

        <div className="flex flex-col border-t border-gray-200 pt-3">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</span>
          <span className="text-gray-800 font-medium">{contact.email}</span>
        </div>

        <div className="flex flex-col border-t border-gray-200 pt-3">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Contact ID</span>
          <span className="text-gray-400 text-xs tabular-nums">#{contact.id}</span>
        </div>
      </div>

      <div className="mt-6 text-gray-400 text-[10px] italic">
        Last updated: {new Date().toLocaleDateString()}
      </div>
    </div>
  );
};

export default ContactDetails;