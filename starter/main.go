package main

import (
	"flag"
	"log"
	"net/http"
	"time"
)

// Set only in builds that include the site.
var site http.Handler

func main() {
	addr := flag.String("addr", ":8080", "HTTP listen address")
	flag.Parse()
	mux := http.NewServeMux()
	mux.HandleFunc("POST /api/estimate", estimate)
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusNoContent)
	})
	if site != nil {
		mux.Handle("GET /", site)
	}
	server := http.Server{Addr: *addr, Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	log.Printf("Listening on %s", *addr)
	log.Fatal(server.ListenAndServe())
}
