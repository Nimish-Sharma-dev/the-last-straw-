import { useGLTF } from '@react-three/drei'

export default function Model({ url, fallback, ...props }) {
  try {
    const { scene } = useGLTF(url)
    return <primitive object={scene} {...props} />
  } catch (e) {
    return fallback || null
  }
}
