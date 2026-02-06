export type Role = 'user' | 'admin';

export interface Member {
  id: string;
  username: string;
  password: string;
  fullName: string;
  role: Role;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  status: 'available' | 'borrowed';
}

export interface BorrowRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  memberId: string;
  memberName: string;
  borrowDate: string;
  returnDate: string | null; // ถ้า null คือยังไม่คืน
}