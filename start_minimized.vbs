' Run start.bat minimized without visible console
Set objShell = CreateObject("WScript.Shell")
strBatFile = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName) & "\start.bat"
objShell.Run strBatFile, 7
