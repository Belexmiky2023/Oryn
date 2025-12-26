
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Editor, Rating, Transaction, User } from '../types';

interface DataContextType {
  editors: Editor[];
  ratings: Rating[];
  transactions: Transaction[];
  registeredUsers: Partial<User>[];
  addVote: (editorId: string, userId: string) => void;
  addRating: (rating: Rating) => void;
  addTransaction: (tx: Transaction) => void;
  addEditor: (editor: Editor) => void;
  removeEditor: (id: string) => void;
  trackUser: (user: User) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const INITIAL_EDITORS: Editor[] = [
  { id: '1', name: 'Zenix FX', videoUrl: 'https://vimeo.com/839077063', thumbnailUrl: 'https://picsum.photos/seed/editor1/800/450', votes: 124 },
  { id: '2', name: 'Motion Guru', videoUrl: 'https://vimeo.com/839077063', thumbnailUrl: 'https://picsum.photos/seed/editor2/800/450', votes: 89 },
  { id: '3', name: 'Pixel Storm', videoUrl: 'https://vimeo.com/839077063', thumbnailUrl: 'https://picsum.photos/seed/editor3/800/450', votes: 256 },
  { id: '4', name: 'After Flux', videoUrl: 'https://vimeo.com/839077063', thumbnailUrl: 'https://picsum.photos/seed/editor4/800/450', votes: 67 },
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [editors, setEditors] = useState<Editor[]>([]);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [registeredUsers, setRegisteredUsers] = useState<Partial<User>[]>([]);

  useEffect(() => {
    const savedEditors = localStorage.getItem('oryn_editors');
    const savedRatings = localStorage.getItem('oryn_ratings');
    const savedTxs = localStorage.getItem('oryn_transactions');
    const savedUsers = localStorage.getItem('oryn_registered_users');

    setEditors(savedEditors ? JSON.parse(savedEditors) : INITIAL_EDITORS);
    setRatings(savedRatings ? JSON.parse(savedRatings) : []);
    setTransactions(savedTxs ? JSON.parse(savedTxs) : []);
    setRegisteredUsers(savedUsers ? JSON.parse(savedUsers) : []);
  }, []);

  const saveEditors = (newEditors: Editor[]) => {
    setEditors(newEditors);
    localStorage.setItem('oryn_editors', JSON.stringify(newEditors));
  };

  const trackUser = (user: User) => {
    setRegisteredUsers(prev => {
      if (prev.find(u => u.id === user.id)) return prev;
      const newUsers = [...prev, { ...user, lastSeen: Date.now() }];
      localStorage.setItem('oryn_registered_users', JSON.stringify(newUsers));
      return newUsers;
    });
  };

  const addVote = (editorId: string, userId: string) => {
    const newEditors = editors.map(e => 
      e.id === editorId ? { ...e, votes: e.votes + 1 } : e
    );
    saveEditors(newEditors);
    localStorage.setItem(`voted_${userId}`, 'true');
    localStorage.setItem(`votedFor_${userId}`, editorId);
  };

  const addRating = (rating: Rating) => {
    const newRatings = [...ratings, rating];
    setRatings(newRatings);
    localStorage.setItem('oryn_ratings', JSON.stringify(newRatings));
    localStorage.setItem(`rated_${rating.userId}`, 'true');
  };

  const addTransaction = (tx: Transaction) => {
    const newTxs = [...transactions, tx];
    setTransactions(newTxs);
    localStorage.setItem('oryn_transactions', JSON.stringify(newTxs));
  };

  const addEditor = (editor: Editor) => {
    const newEditors = [...editors, editor];
    saveEditors(newEditors);
  };

  const removeEditor = (id: string) => {
    const newEditors = editors.filter(e => e.id !== id);
    saveEditors(newEditors);
  };

  return (
    <DataContext.Provider value={{ 
      editors, ratings, transactions, registeredUsers,
      addVote, addRating, addTransaction, addEditor, removeEditor, trackUser
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};
