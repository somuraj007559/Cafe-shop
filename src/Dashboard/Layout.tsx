import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

type Props = {
    children: ReactNode;
};

export default function Layout({ children }: Props) {
    return (
        <div className="min-h-screen flex bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Header />
                <main className="p-6">{children}</main>
            </div>
        </div>
    );
}
