import { useEffect, useState } from 'react'

function TypingRoles({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [characterIndex, setCharacterIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const isComplete = characterIndex === currentRole.length
    const isEmpty = characterIndex === 0
    const delay = deleting ? 42 : isComplete ? 1200 : 78

    const timeout = window.setTimeout(() => {
      if (!deleting && isComplete) {
        setDeleting(true)
        return
      }

      if (deleting && isEmpty) {
        setDeleting(false)
        setRoleIndex((index) => (index + 1) % roles.length)
        return
      }

      setCharacterIndex((index) => index + (deleting ? -1 : 1))
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [characterIndex, deleting, roleIndex, roles])

  return (
    <span className="inline-flex min-h-8 items-center text-cyan-200 sm:min-h-9">
      {roles[roleIndex].slice(0, characterIndex)}
      <span className="ml-1 h-7 w-0.5 animate-pulse rounded-full bg-cyan-300 sm:h-8" />
    </span>
  )
}

export default TypingRoles
