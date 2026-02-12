
export function Footer() {
    return <div className='mx-auto text-gray-500 text-sm'>
        <div className='flex flex-col items-center justify-center'>
            <p className='text-center'>
                crafted by <b>Abhishek</b>
                <div >© {new Date().getFullYear()}. All rights reserved.</div>
            </p>
        </div>
    </div>
}