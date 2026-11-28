import "./globals.css";import type {ReactNode} from "react";
export const metadata={title:"WorkSphere",description:"Role-based project workspace"};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>;}
