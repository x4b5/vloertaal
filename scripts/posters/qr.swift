import CoreImage
import Foundation
// usage: qr <url> <out.svg>  -> SVG met één pad, zonder witrand, kleur #1e2226
let args = CommandLine.arguments
let data = args[1].data(using: .utf8)!
let f = CIFilter(name: "CIQRCodeGenerator")!
f.setValue(data, forKey: "inputMessage")
f.setValue("M", forKey: "inputCorrectionLevel")
let img = f.outputImage!
let ctx = CIContext()
let ext = img.extent
let w = Int(ext.width), h = Int(ext.height)
var buf = [UInt8](repeating: 0, count: w * h * 4)
ctx.render(img, toBitmap: &buf, rowBytes: w * 4, bounds: ext, format: .RGBA8, colorSpace: CGColorSpaceCreateDeviceRGB())
// CoreImage zet 1 module witrand rondom; die halen we eraf
let q = 1
let n = w - 2 * q
var d = ""
for y in 0..<n {
  for x in 0..<n {
    let px = x + q, py = (h - 1 - (y + q)) // bitmap is van onder naar boven
    _ = py
    let row = y + q
    let i = (row * w + px) * 4
    if buf[i] < 128 { d += "M\(x) \(y)h1v1h-1z" }
  }
}
let svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \(n) \(n)\" shape-rendering=\"crispEdges\"><path fill=\"#1e2226\" d=\"\(d)\"/></svg>"
try! svg.write(toFile: args[2], atomically: true, encoding: .utf8)
print("modules:", n)
