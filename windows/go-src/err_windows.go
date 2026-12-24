package main

import (
	"syscall"
	"unsafe"
)

func showError() {
	u := syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW")
	t, _ := syscall.UTF16PtrFromString("JEnglish cần Microsoft Edge WebView2 Runtime (có sẵn trên Windows 10/11 cập nhật).\nTải tại: https://go.microsoft.com/fwlink/p/?LinkId=2124703")
	c, _ := syscall.UTF16PtrFromString("JEnglish")
	u.Call(0, uintptr(unsafe.Pointer(t)), uintptr(unsafe.Pointer(c)), 0x10)
}
