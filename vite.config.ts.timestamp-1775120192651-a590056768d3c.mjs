// vite.config.ts
import { defineConfig } from "file:///D:/Elite%20Associate/portfolio/kunalPortfolio/node_modules/vite/dist/node/index.js";
import react from "file:///D:/Elite%20Associate/portfolio/kunalPortfolio/node_modules/@vitejs/plugin-react/dist/index.js";
var vite_config_default = defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 3e3,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/three") || id.includes("node_modules/three-stdlib")) {
            return "vendor-three";
          }
          if (id.includes("@react-three/rapier") || id.includes("@dimforge/rapier3d")) {
            return "vendor-rapier";
          }
          if (id.includes("@react-three/fiber") || id.includes("@react-three/drei") || id.includes("@react-three/postprocessing")) {
            return "vendor-r3f";
          }
          if (id.includes("node_modules/gsap")) {
            return "vendor-gsap";
          }
          if (id.includes("node_modules/lenis")) {
            return "vendor-lenis";
          }
          if (id.includes("node_modules/react-fast-marquee") || id.includes("node_modules/react-icons") || id.includes("node_modules/split-type")) {
            return "vendor-ui";
          }
        }
      }
    }
  },
  optimizeDeps: {
    include: ["three", "gsap"]
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxFbGl0ZSBBc3NvY2lhdGVcXFxccG9ydGZvbGlvXFxcXGt1bmFsUG9ydGZvbGlvXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFxFbGl0ZSBBc3NvY2lhdGVcXFxccG9ydGZvbGlvXFxcXGt1bmFsUG9ydGZvbGlvXFxcXHZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi9FbGl0ZSUyMEFzc29jaWF0ZS9wb3J0Zm9saW8va3VuYWxQb3J0Zm9saW8vdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tIFwidml0ZVwiO1xuaW1wb3J0IHJlYWN0IGZyb20gXCJAdml0ZWpzL3BsdWdpbi1yZWFjdFwiO1xuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICBwbHVnaW5zOiBbcmVhY3QoKV0sXG4gIGJ1aWxkOiB7XG4gICAgY2h1bmtTaXplV2FybmluZ0xpbWl0OiAzMDAwLFxuICAgIHJvbGx1cE9wdGlvbnM6IHtcbiAgICAgIG91dHB1dDoge1xuICAgICAgICBtYW51YWxDaHVua3MoaWQpIHtcbiAgICAgICAgICAvLyBSZWFjdCBjb3JlXG4gICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKFwibm9kZV9tb2R1bGVzL3JlYWN0L1wiKSB8fCBpZC5pbmNsdWRlcyhcIm5vZGVfbW9kdWxlcy9yZWFjdC1kb20vXCIpKSB7XG4gICAgICAgICAgICByZXR1cm4gXCJ2ZW5kb3ItcmVhY3RcIjtcbiAgICAgICAgICB9XG4gICAgICAgICAgLy8gVGhyZWUuanMgKyBzdGRsaWIgKGtlZXAgdG9nZXRoZXIgXHUyMDE0IHRoZXkgY3Jvc3MtcmVmZXJlbmNlKVxuICAgICAgICAgIGlmIChpZC5pbmNsdWRlcyhcIm5vZGVfbW9kdWxlcy90aHJlZVwiKSB8fCBpZC5pbmNsdWRlcyhcIm5vZGVfbW9kdWxlcy90aHJlZS1zdGRsaWJcIikpIHtcbiAgICAgICAgICAgIHJldHVybiBcInZlbmRvci10aHJlZVwiO1xuICAgICAgICAgIH1cbiAgICAgICAgICAvLyBSYXBpZXIgV0FTTSBwaHlzaWNzIFx1MjAxNCBpc29sYXRlZCBzbyBpdCBjYW4gYmUgYXN5bmMtbG9hZGVkXG4gICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKFwiQHJlYWN0LXRocmVlL3JhcGllclwiKSB8fCBpZC5pbmNsdWRlcyhcIkBkaW1mb3JnZS9yYXBpZXIzZFwiKSkge1xuICAgICAgICAgICAgcmV0dXJuIFwidmVuZG9yLXJhcGllclwiO1xuICAgICAgICAgIH1cbiAgICAgICAgICAvLyBSM0YgKyBwb3N0cHJvY2Vzc2luZyAod2l0aG91dCByYXBpZXIpXG4gICAgICAgICAgaWYgKFxuICAgICAgICAgICAgaWQuaW5jbHVkZXMoXCJAcmVhY3QtdGhyZWUvZmliZXJcIikgfHxcbiAgICAgICAgICAgIGlkLmluY2x1ZGVzKFwiQHJlYWN0LXRocmVlL2RyZWlcIikgfHxcbiAgICAgICAgICAgIGlkLmluY2x1ZGVzKFwiQHJlYWN0LXRocmVlL3Bvc3Rwcm9jZXNzaW5nXCIpXG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICByZXR1cm4gXCJ2ZW5kb3ItcjNmXCI7XG4gICAgICAgICAgfVxuICAgICAgICAgIC8vIEdTQVAgKyBTY3JvbGxUcmlnZ2VyXG4gICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKFwibm9kZV9tb2R1bGVzL2dzYXBcIikpIHtcbiAgICAgICAgICAgIHJldHVybiBcInZlbmRvci1nc2FwXCI7XG4gICAgICAgICAgfVxuICAgICAgICAgIC8vIExlbmlzIHNtb290aCBzY3JvbGxcbiAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoXCJub2RlX21vZHVsZXMvbGVuaXNcIikpIHtcbiAgICAgICAgICAgIHJldHVybiBcInZlbmRvci1sZW5pc1wiO1xuICAgICAgICAgIH1cbiAgICAgICAgICAvLyBTbWFsbCBVSSBsaWJzXG4gICAgICAgICAgaWYgKFxuICAgICAgICAgICAgaWQuaW5jbHVkZXMoXCJub2RlX21vZHVsZXMvcmVhY3QtZmFzdC1tYXJxdWVlXCIpIHx8XG4gICAgICAgICAgICBpZC5pbmNsdWRlcyhcIm5vZGVfbW9kdWxlcy9yZWFjdC1pY29uc1wiKSB8fFxuICAgICAgICAgICAgaWQuaW5jbHVkZXMoXCJub2RlX21vZHVsZXMvc3BsaXQtdHlwZVwiKVxuICAgICAgICAgICkge1xuICAgICAgICAgICAgcmV0dXJuIFwidmVuZG9yLXVpXCI7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICB9LFxuICBvcHRpbWl6ZURlcHM6IHtcbiAgICBpbmNsdWRlOiBbXCJ0aHJlZVwiLCBcImdzYXBcIl0sXG4gIH0sXG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBNlQsU0FBUyxvQkFBb0I7QUFDMVYsT0FBTyxXQUFXO0FBRWxCLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzFCLFNBQVMsQ0FBQyxNQUFNLENBQUM7QUFBQSxFQUNqQixPQUFPO0FBQUEsSUFDTCx1QkFBdUI7QUFBQSxJQUN2QixlQUFlO0FBQUEsTUFDYixRQUFRO0FBQUEsUUFDTixhQUFhLElBQUk7QUFFZixjQUFJLEdBQUcsU0FBUyxxQkFBcUIsS0FBSyxHQUFHLFNBQVMseUJBQXlCLEdBQUc7QUFDaEYsbUJBQU87QUFBQSxVQUNUO0FBRUEsY0FBSSxHQUFHLFNBQVMsb0JBQW9CLEtBQUssR0FBRyxTQUFTLDJCQUEyQixHQUFHO0FBQ2pGLG1CQUFPO0FBQUEsVUFDVDtBQUVBLGNBQUksR0FBRyxTQUFTLHFCQUFxQixLQUFLLEdBQUcsU0FBUyxvQkFBb0IsR0FBRztBQUMzRSxtQkFBTztBQUFBLFVBQ1Q7QUFFQSxjQUNFLEdBQUcsU0FBUyxvQkFBb0IsS0FDaEMsR0FBRyxTQUFTLG1CQUFtQixLQUMvQixHQUFHLFNBQVMsNkJBQTZCLEdBQ3pDO0FBQ0EsbUJBQU87QUFBQSxVQUNUO0FBRUEsY0FBSSxHQUFHLFNBQVMsbUJBQW1CLEdBQUc7QUFDcEMsbUJBQU87QUFBQSxVQUNUO0FBRUEsY0FBSSxHQUFHLFNBQVMsb0JBQW9CLEdBQUc7QUFDckMsbUJBQU87QUFBQSxVQUNUO0FBRUEsY0FDRSxHQUFHLFNBQVMsaUNBQWlDLEtBQzdDLEdBQUcsU0FBUywwQkFBMEIsS0FDdEMsR0FBRyxTQUFTLHlCQUF5QixHQUNyQztBQUNBLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFBQSxFQUNBLGNBQWM7QUFBQSxJQUNaLFNBQVMsQ0FBQyxTQUFTLE1BQU07QUFBQSxFQUMzQjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==
