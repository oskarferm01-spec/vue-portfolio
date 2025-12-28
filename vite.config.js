import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/vue-portfolio/' // Byt till ditt repo-namn!
})
```

**Skapa `.gitignore`** (om den inte finns):
```
node_modules
dist
.DS_Store