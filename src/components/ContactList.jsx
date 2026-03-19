import ContactItem from "./ContactItem";

const ContactList = ({ contacts, onDelete, onEdit, onView }) => {
  if (!contacts.length)
    return <p className="text-gray-500">No contacts found</p>;

  return (
    <div>
      {contacts.map((c) => (
        <ContactItem
          key={c.id}
          contact={c}
          onDelete={onDelete}
          onEdit={onEdit}
          onView={onView}
        />
      ))}
    </div>
  );
};

export default ContactList;