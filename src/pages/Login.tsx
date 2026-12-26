import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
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
import { Form, FormControl, FormField, FormItem, FormMessage } from "../components/ui/form"

const Login = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<MasterAccount>({
    defaultValues: {
      id: "",
      password: "",
    },
  })

  const onSubmit = form.handleSubmit(data => {
    setShowPassword(false)
    masterLogin(data)
  })

  const goToMain = (): void => {
    logoutAdmin()
    navigate(PAGE_PATH.MAIN)
  }

  const masterLogin = async (data: MasterAccount): Promise<void> => {
    try {
      if (!await loginAdmin(data)) {
        toast.error("관리자 아이디와 비밀번호를 확인해주세요.")
        return
      }
      toast.success("로그인 성공!")
      navigate(PAGE_PATH.MAIN)
    } catch (error) {
      toast.error("서버 오류가 발생했습니다.")
    }
  }

  return (
    <div className="w-full h-[100dvh]">
      <Layout>
        <div className="w-full h-full flex flex-col justify-center items-center gap-8">
          {/* 로고 이미지 */}
          <div className="w-[50%] h-[50%] max-w-[40%] max-h-[40%]">
            <img src={mcyIcon} alt="MCY 아이콘" className="w-full h-full" />
          </div>
          {/* 로그인 입력창 */}
          <Form {...form}>
            <form onSubmit={onSubmit} className="w-full max-w-[90%] h-[50%] flex flex-col justify-center items-center box-border gap-4 px-[10%]">
              <FormField
                control={form.control}
                name="id"
                render={({ field }) => (
                  <FormItem className="w-full h-[60px]">
                    <FormControl>
                      <Input
                        placeholder="마스터 아이디"
                        className="w-full h-full border-1 border-solid border-black rounded-[17px] bg-[#F0F0F0] text-center text-black focus:border-black focus:outline-none focus:ring-0 focus:ring-transparent focus:shadow-none focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-transparent focus-visible:shadow-none text-base placeholder:text-base p-0 m-0 box-border ring-0 "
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
                  <FormItem className="w-full h-[60px]">
                    <div className="relative h-full">
                      <FormControl>
                        <Input
                          placeholder="비밀번호"
                          aria-label="비밀번호"
                          type={showPassword ? "text" : "password"}
                          autoComplete="current-password"
                          className="w-full h-full border-1 border-solid border-black rounded-[17px] bg-[#F0F0F0] text-center text-black focus:border-black focus:outline-none focus:ring-0 focus:ring-transparent focus:shadow-none focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-transparent focus-visible:shadow-none text-base placeholder:text-base px-12 py-0 m-0 box-border ring-0"
                          {...field}
                        />
                      </FormControl>
                      <Button
                        variant="ghost"
                        type="button"
                        aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                        className="absolute inset-y-0 right-0 h-full w-12 rounded-2xl border-0 bg-transparent p-0 text-gray-600 hover:bg-transparent hover:text-black focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-600 [&_svg]:size-5"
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
                className="w-full h-[60px] border-1 border-solid border-black rounded-[17px] bg-[#B4DFC3] text-center text-black focus:border-black focus:outline-none text-base hover:bg-[#B4DFC3] hover:border-black  active:bg-[#B4DFC3]  p-0 m-0 box-border">
                로그인
              </Button>
              <Button
                type="button"
                className="w-full h-[60px] border-1 border-solid border-black rounded-[17px] bg-white text-center text-black focus:border-black focus:outline-none text-base hover:bg-white active:bg-white hover:opacity-100 hover:border-black active:opacity-100 p-0 m-0 box-border"
                onClick={goToMain}>
                GO MCY
              </Button>
            </form>
          </Form>
        </div>
        <Footer />
      </Layout>
    </div>
  )
}

export default Login
