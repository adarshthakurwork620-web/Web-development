import tkinter as tk

root=tk.Tk()
root.title("Enter box")
root.geometry("500x400")
tk.Label(root,text="Name").pack()
name=tk.Entry(root)
name.pack()

root.mainloop()