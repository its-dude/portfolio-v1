
export function Footer() {
    return <div className='mx-auto text-gray-500 text-sm'>
        <div className='flex flex-col items-center justify-center'>
            <p className='text-center'>
                crafted by <b>Abhishek</b>
                <br />
                <span >© {new Date().getFullYear()}. All rights reserved.</span>
            </p>
        </div>
    </div>
}