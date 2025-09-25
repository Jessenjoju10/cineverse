import React from 'react';

function DashboardPage({ user }) {
  return (
    <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">Welcome back, {user.username}!</h1>
        <p className="text-brand-light-gray">This is your dashboard. You can now browse films, create lists, and log movies you've watched.</p>
    </div>
  );
}

export default DashboardPage;