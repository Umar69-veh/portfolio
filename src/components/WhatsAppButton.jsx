import { motion } from 'framer-motion'

export default function WhatsAppButton() {
  const phoneNumber = '923010573908'
  const message = encodeURIComponent("Hi Umar, I visited your portfolio and I'm interested in discussing a project!")
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-7 right-6 z-50 group flex items-center gap-2 p-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-lg shadow-[#25D366]/30 transition-all duration-300"
    >
      {/* Pulse ring animation */}
      <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />

      {/* WhatsApp SVG Icon */}
      <svg
        className="w-6 h-6 fill-current relative z-10"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.461c-1.761 0-3.487-.473-5.006-1.369l-.358-.21-3.722.977.993-3.628-.23-.366c-.982-1.562-1.501-3.367-1.501-5.21 0-5.452 4.436-9.888 9.888-9.888 2.64 0 5.122 1.03 6.988 2.898 1.868 1.868 2.897 4.35 2.896 6.99 0 5.454-4.437 9.888-9.89 9.888m0-18.176c-4.57 0-8.288 3.717-8.288 8.288 0 1.77.56 3.42 1.613 4.793l.205.267-.588 2.148 2.197-.576.257.153c1.328.788 2.85 1.205 4.604 1.205 4.57 0 8.287-3.717 8.287-8.288 0-2.214-.862-4.295-2.43-5.864-1.568-1.569-3.649-2.431-5.863-2.431" />
      </svg>

      {/* Label expanding on hover */}
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-semibold pr-1">
        Chat on WhatsApp
      </span>
    </motion.a>
  )
}
