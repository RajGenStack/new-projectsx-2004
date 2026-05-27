import { useEffect } from 'react'

export function useCursor() {
  useEffect(() => {
    const cursor = document.createElement('div')
    const follower = document.createElement('div')
    cursor.className = 'custom-cursor'
    follower.className = 'custom-cursor-follower'
    document.body.appendChild(cursor)
    document.body.appendChild(follower)

    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.left = mouseX + 'px'
      cursor.style.top = mouseY + 'px'
    }

    const animate = () => {
      followerX += (mouseX - followerX) * 0.12
      followerY += (mouseY - followerY) * 0.12
      follower.style.left = followerX + 'px'
      follower.style.top = followerY + 'px'
      requestAnimationFrame(animate)
    }

    const onEnter = () => {
      cursor.style.width = '6px'
      cursor.style.height = '6px'
      follower.style.width = '50px'
      follower.style.height = '50px'
    }

    const onLeave = () => {
      cursor.style.width = '12px'
      cursor.style.height = '12px'
      follower.style.width = '36px'
      follower.style.height = '36px'
    }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    animate()

    return () => {
      document.removeEventListener('mousemove', onMove)
      cursor.remove()
      follower.remove()
    }
  }, [])
}
