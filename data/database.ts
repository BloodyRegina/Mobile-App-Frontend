// data/database.ts
import { Book, Borrowing, Member } from '../types';

// ข้อมูลตัวอย่าง (Mock Data)
let members: Member[] = [
  { member_id: '1', username: 'admin', password: '123', full_name: 'Admin User', role: 'admin' },
  { member_id: '2', username: 'user1', password: '123', full_name: 'John Doe', role: 'user' },
];

let books: Book[] = [
  { book_id: '1', title: 'React Native Basic', author: 'Dev Author', status: 'available' },
  { book_id: '2', title: 'Advanced TypeScript', author: 'JS Master', status: 'borrowed' },
  { book_id: '3', title: 'Expo Guide', author: 'Expo Team', status: 'available' },
];

let borrowings: Borrowing[] = [
    { borrow_id: '1', member_id: '2', book_id: '2', borrow_date: '2023-10-01', return_date: null }
];

// Functions จำลองการทำงานของ Database
export const login = (user: string, pass: string) => {
  return members.find(m => m.username === user && m.password === pass);
};

export const register = (newMember: Member) => {
  members.push(newMember);
};

export const getBooks = () => books;

export const addBook = (book: Book) => {
  books.push(book);
};

export const borrowBook = (memberId: string, bookId: string) => {
  const bookIndex = books.findIndex(b => b.book_id === bookId);
  if (bookIndex >= 0 && books[bookIndex].status === 'available') {
    books[bookIndex].status = 'borrowed';
    borrowings.push({
      borrow_id: Date.now().toString(),
      member_id: memberId,
      book_id: bookId,
      borrow_date: new Date().toISOString().split('T')[0],
      return_date: null,
    });
    return true;
  }
  return false;
};

export const getHistory = (memberId: string) => {
  return borrowings.filter(b => b.member_id === memberId);
};