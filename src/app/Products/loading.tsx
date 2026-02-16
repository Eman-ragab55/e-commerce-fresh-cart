import React from 'react'

export default function loading() {
    return (
        <>
            <div className='flex justify-center bg-cyan-950'>
                <div className="spinner">
                    <div className="cube1"></div>
                    <div className="cube2"></div>
                </div>
            </div>

        </>
    )
}