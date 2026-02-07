import { useState } from 'react'

interface AvatarProps {
    name: string
    src?: string
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
    className?: string
    rounded?: string
}

const Avatar = ({ name, src, size = 'md', className = '', rounded = 'rounded-full' }: AvatarProps) => {
    const [imageError, setImageError] = useState(false)

    const sizeClasses = {
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-16 h-16 text-xl',
        xl: 'w-24 h-24 text-3xl',
        full: 'w-full h-full text-4xl'
    }

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(part => part[0])
            .slice(0, 2)
            .join('')
            .toUpperCase()
    }

    // Generate consistent color based on name length
    const colors = [
        'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-yellow-500',
        'bg-red-500', 'bg-indigo-500', 'bg-pink-500', 'bg-teal-500'
    ]
    const colorIndex = name.length % colors.length
    const bgColor = colors[colorIndex]

    if (src && !imageError) {
        return (
            <img
                src={src}
                alt={name}
                className={`${sizeClasses[size]} ${rounded} object-cover shadow-sm ${className}`}
                onError={() => setImageError(true)}
            />
        )
    }

    return (
        <div
            className={`${sizeClasses[size]} ${bgColor} ${rounded} flex items-center justify-center text-white font-bold shadow-sm ${className}`}
        >
            {getInitials(name)}
        </div>
    )
}

export default Avatar
