import React from 'react';

export const ClientPage = () => {
  const clients = [
    { id: 1, name: 'PT. Sukses Selalu', email: 'sukses@email.com' },
    { id: 2, name: 'CV. Maju Jaya', email: 'majujaya@email.com' },
    { id: 3, name: 'PT. Andalan Sejahtera', email: 'andalan@email.com' },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Daftar Klien</h1>
      <button style={styles.button}>+ Tambah Klien</button>
      <ul style={styles.list}>
        {clients.map((client) => (
          <li key={client.id} style={styles.listItem}>
            <strong>{client.name}</strong>
            <p>{client.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    fontSize: '2rem',
    marginBottom: '1rem',
  },
  button: {
    padding: '0.5rem 1rem',
    marginBottom: '1.5rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  list: {
    listStyleType: 'none',
    padding: 0,
  },
  listItem: {
    border: '1px solid #ccc',
    borderRadius: '5px',
    padding: '1rem',
    marginBottom: '1rem',
  },
};
