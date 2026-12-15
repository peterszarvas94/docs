package main

import (
	"encoding/json"
	"errors"
	"net/http"
	"strings"
)

// region estimate
func estimate(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, 64<<10)
	if err := r.ParseForm(); err != nil {
		var limit *http.MaxBytesError
		if errors.As(err, &limit) {
			http.Error(w, "Shorten the passage.", http.StatusRequestEntityTooLarge)
		} else {
			http.Error(w, "Invalid form.", http.StatusBadRequest)
		}
		return
	}

	words := len(strings.Fields(r.PostForm.Get("text")))
	if words == 0 {
		http.Error(w, "Enter a passage.", http.StatusBadRequest)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]int{
		"words":   words,
		"seconds": (words*60 + 199) / 200,
	})
}

// endregion
