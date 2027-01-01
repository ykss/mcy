import { useEffect, useRef, useState } from "react"
import { ArrowRight, Eye, EyeOff } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-hot-toast"
import { useForm } from "react-hook-form"

import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { loginAdmin, logoutAdmin } from "../api/mcyMasterIdApi"
import type { MasterAccount } from "../types/MasterAccount"
import PAGE_PATH from "../constants/path"
import Layout from "../components/Layout/Layout"
import Footer from "../components/Layout/Footer"
import mcyIcon from "../assets/images/Login/MCYICON.svg"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../components/ui/form"

const Login = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const pendingLogin = useRef<AbortController | null>(null)

  useEffect(() => () => pendingLogin.current?.abort(), [])

  const form = useForm<MasterAccount>({
    defaultValues: {
      id: "",
      password: "",
    },
  })

  const onSubmit = form.handleSubmit(data => {
    setShowPassword(false)
    return masterLogin(data)
  })

  const goToMain = (): void => {
    logoutAdmin()
    navigate(PAGE_PATH.MAIN)
  }

  const masterLogin = async (data: MasterAccount): Promise<void> => {
    pendingLogin.current?.abort()
    const request = new AbortController()
    pendingLogin.current = request
    try {
      const success = await loginAdmin(data, request.signal)
      if (request.signal.aborted) return
      if (!success) {
        toast.error("관리자 아이디와 비밀번호를 확인해주세요.")
        return
      }
      toast.success("로그인 성공!")
      navigate(PAGE_PATH.MAIN)
    } catch (error) {
      if (!request.signal.aborted) {
        toast.error(error instanceof Error ? error.message : "로그인에 실패했어요.")
      }
    }
  }

  const inputStyle = "h-[52px] w-full rounded-xl border border-solid border-[#dfe1e5] bg-white px-4 text-base text-mcy-ink placeholder:text-[#757880] focus-visible:border-mcy-blue focus-visible:ring-2 focus-visible:ring-mcy-selected"

  return (
    <Layout>
      <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center px-6 pb-6 pt-[calc(2rem+env(safe-area-inset-top))]">
        <header className="mb-8 flex flex-col items-center gap-4">
          <img src={mcyIcon} alt="" className="size-[84px] min-[600px]:size-24" />
          <h1 className="text-[32px] font-bold tracking-[0.08em]">MCY</h1>
        </header>
        <Form {...form}>
          <form onSubmit={onSubmit} className="flex w-full flex-col gap-4 tracking-tight">
            <FormField
              control={form.control}
              name="id"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="text-sm font-semibold">아이디</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="마스터 아이디"
                      autoComplete="username"
                      className={inputStyle}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="text-sm font-semibold">비밀번호</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder="비밀번호"
                        aria-label="비밀번호"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        className={`${inputStyle} pr-12`}
                        {...field}
                      />
                    </FormControl>
                    <Button
                      variant="ghost"
                      type="button"
                      aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                      className="absolute inset-y-0 right-0 h-full w-12 rounded-xl border-0 bg-transparent p-0 text-mcy-muted hover:bg-transparent hover:text-mcy-ink focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mcy-blue [&_svg]:size-5"
                      onMouseDown={event => event.preventDefault()}
                      onClick={() => setShowPassword(visible => !visible)}
                    >
                      {showPassword ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="mt-2 h-[52px] w-full rounded-xl border-0 bg-mcy-blue p-0 text-base font-semibold text-white shadow-none hover:bg-[#174ebc] focus-visible:ring-mcy-blue"
            >
              {form.formState.isSubmitting ? "로그인 중…" : "로그인"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-[52px] w-full rounded-xl border border-solid border-mcy-line bg-white p-0 text-base font-semibold text-mcy-ink hover:bg-mcy-soft hover:text-mcy-ink"
              onClick={goToMain}
              disabled={form.formState.isSubmitting}
            >
              GO MCY <ArrowRight size={18} aria-hidden />
            </Button>
          </form>
        </Form>
      </main>
      <Footer />
    </Layout>
  )
}

export default Login
