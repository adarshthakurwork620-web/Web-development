from tkinter import messagebox
import tkinter as tk  
def click():
    Username=U.get()
    Password=p.get()

    if Username=="admin" and Password=="1234":
        msg=messagebox.showinfo("successful login")
    else:
        msg=messagebox.showerror("error")    
root=tk.Tk()
root.title("sign in")
root.geometry("500x400")
tk.Label(root,text="sign in").pack(pady=20,padx=20)

tk.Label(root,text="Username").pack()
U=tk.Entry(root)
U.pack()
tk.Label(root,text="password").pack()
p=tk.Entry(root,show="*")
p.pack()

tk.Button(root,text="login",command=click).pack()

msg=tk.Message(root,text="")
msg.pack()

root.mainloop()
