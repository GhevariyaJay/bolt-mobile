import { Button } from './ui/button';
import {
    ClearkProvider,
    SignInButton,
    SignUpButton,
    SignedIn,
    SignedOut,
    UserButton,
  } from "@clerk/nextjs";

export function Appbar() {
    return(
        <div className = 'flex justify-between'>
            <div>Boulyt</div>            
            <div> 
                <SignedOut>
                <SignInButton />
                <SignUpButton />
                </SignedOut>
                <SignedIn>
                    <UserButton />
                </SignedIn>
            </div>
        </div>  
    )
}