import React from 'react'
import Image from 'next/image';

const SignInWithGithub = () => {
    return (
        <div>
            <button
                aria-label="Sign in with GitHub"
                className="flex items-center gap-2 bg-white border border-button-border-light rounded-full p-0.5 pr-4 cursor-pointer hover:bg-gray-100"
            >
                <div className="flex items-center justify-center bg-white w-9 h-9 rounded-full">
                    <Image width={24} height={24} src="/github.svg" loading="lazy" alt="github logo" />
                </div>
                <span className="text-sm text-google-text-gray tracking-wider">Sign in with GitHub</span>
            </button>
        </div>
    )
}

export default SignInWithGithub
