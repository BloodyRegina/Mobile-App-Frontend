import { Book, BorrowRecord, Member } from '../types';

// --- Mock Data ---
export const members: Member[] = [
  { id: '1', username: 'user', password: '123', fullName: 'General User', role: 'user' },
  { id: '2', username: 'admin', password: '123', fullName: 'Admin Staff', role: 'admin' },
];

export const books: Book[] = [
  { id: '1', title: 'React Native 101', author: 'John Doe', status: 'available' },
  { id: '2', title: 'Advanced Expo', author: 'Jane Smith', status: 'borrowed' },
  { id: '3', title: 'UX/UI Design', author: 'Designer X', status: 'available' },
];

export const borrowRecords: BorrowRecord[] = [
    { id: '101', bookId: '2', bookTitle: 'Advanced Expo', memberId: '1', memberName: 'General User', borrowDate: '2023-10-01', returnDate: null }
];

// --- Logic Functions ---

// Auth
export const login = (u: string, p: string) => members.find(m => m.username === u && m.password === p);
export const register = (m: Member) => members.push(m);

// User Actions
export const getAvailableBooks = () => books; // สำหรับหน้ารายการหนังสือ
export const borrowBook = (userId: string, bookId: string) => {
  const book = books.find(b => b.id === bookId);
  const user = members.find(m => m.id === userId);
  if (book && book.status === 'available' && user) {
    book.status = 'borrowed';
    borrowRecords.push({
      id: Date.now().toString(),
      bookId: book.id,
      bookTitle: book.title,
      memberId: user.id,
      memberName: user.fullName,
      borrowDate: new Date().toISOString().split('T')[0],
      returnDate: null
    });
    return true;
  }
  return false;
};

export const returnBook = (recordId: string, bookId: string) => {
  const record = borrowRecords.find(r => r.id === recordId);
  const book = books.find(b => b.id === bookId);
  if (record && book) {
    record.returnDate = new Date().toISOString().split('T')[0];
    book.status = 'available';
    return true;
  }
  return false;
};

export const getMyHistory = (userId: string) => borrowRecords.filter(r => r.memberId === userId);
export const getMyActiveBorrows = (userId: string) => borrowRecords.filter(r => r.memberId === userId && r.returnDate === null);

// Admin Actions
export const getAllMembers = () => members;
export const addBook = (title: string, author: string) => {
  books.push({ id: Date.now().toString(), title, author, status: 'available' });
};
export const getBorrowedBooks = () => borrowRecords.filter(r => r.returnDate === null);