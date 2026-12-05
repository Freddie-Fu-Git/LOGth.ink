import crypto from 'node:crypto'

/**
 * 基于自定义 Base58 字母表和 MD5 生成文章 slug
 * 字母表移除了易混淆字符：0, O, o, I, l, 1
 * @param input 原始输入（字符串或 Buffer）
 * @returns 8位 slug
 */
export function generateSlug(input: string | Buffer): string {
  // 自定义字母表（移除了 0, O, o, I, l, 1）
  const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz'
  const BASE = BigInt(ALPHABET.length)

  // 1. 计算 MD5 哈希
  const hash = crypto.createHash('md5').update(input).digest()

  // 2. 将哈希转换为 BigInt 以进行 Base58 编码
  let num = BigInt('0x' + hash.toString('hex'))

  // 3. 执行 Base58 编码
  let encoded = ''
  while (num > 0n) {
    const remainder = Number(num % BASE)
    encoded = ALPHABET[remainder] + encoded
    num = num / BASE
  }

  // 4. 利用哈希值决定截取位置
  // 使用哈希的第一个字节来决定偏移量
  // 偏移量 = hash[0] % (encoded.length - 8)
  const startIndex = hash[0] % (encoded.length - 8)

  // 5. 截取 8 个字符
  return encoded.substring(startIndex, startIndex + 8)
}
